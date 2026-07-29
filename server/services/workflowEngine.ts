import { storage } from "../storage";
import { openaiService } from "./openai";
import { executeAIAgent } from "../ai-services";
import { KarmaService } from "./karmaService";
import type { Workflow, WorkflowExecution } from "@shared/schema";

export interface WorkflowNode {
  id: string;
  type: string;
  data: any;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export class WorkflowEngine {
  async executeWorkflow(
    workflowId: string,
    userId: string,
    input: any = {}
  ): Promise<WorkflowExecution> {
    const workflow = await storage.getWorkflow(workflowId);
    if (!workflow) {
      throw new Error("Workflow not found");
    }

    // Create execution record
    const execution = await storage.createWorkflowExecution({
      workflowId,
      userId,
      status: "running",
      input,
    });

    try {
      const result = await this.runWorkflowNodes(
        workflow.nodes as WorkflowNode[],
        workflow.edges as WorkflowEdge[],
        input
      );

      // Calculate total credits used
      const creditsUsed = result.creditsUsed || 0;

      // Update user credits
      const user = await storage.getUser(userId);
      if (user && (user.apiCredits || 0) >= creditsUsed) {
        await storage.upsertUser({
          ...user,
          apiCredits: (user.apiCredits || 0) - creditsUsed,
        });
      } else {
        throw new Error("Insufficient API credits");
      }

      const executionTime = Date.now() - execution.startedAt!.getTime();
      
      // Update execution with success
      const updatedExecution = await storage.updateWorkflowExecution(execution.id, {
        status: "completed",
        output: result.output,
        creditsUsed,
        executionTime,
        completedAt: new Date(),
      });

      // Award karma points for successful execution
      await KarmaService.awardExecutionPoints(userId, workflowId, executionTime, true);

      console.log("Returning execution with output:", updatedExecution.output);
      return updatedExecution;
    } catch (error) {
      // Update execution with failure
      await storage.updateWorkflowExecution(execution.id, {
        status: "failed",
        error: (error as Error).message,
        executionTime: Date.now() - execution.startedAt!.getTime(),
        completedAt: new Date(),
      });

      throw error;
    }
  }

  private async runWorkflowNodes(
    nodes: WorkflowNode[],
    edges: WorkflowEdge[],
    initialInput: any
  ): Promise<{ output: any; creditsUsed: number }> {
    const nodeResults: Record<string, any> = {};
    let totalCreditsUsed = 0;

    // If no start node, treat first AI agent as start
    let startNode = nodes.find(node => node.type === "start");
    if (!startNode && nodes.length > 0) {
      startNode = nodes[0]; // Use first node as start
    }
    if (!startNode) {
      throw new Error("No nodes found in workflow");
    }

    // Build execution order using topological sort
    const executionOrder = this.getExecutionOrder(nodes, edges, startNode.id);

    // Execute nodes in order
    for (const nodeId of executionOrder) {
      const node = nodes.find(n => n.id === nodeId);
      if (!node) continue;

      // Get input for this node
      const nodeInput = this.getNodeInput(node, edges, nodeResults, initialInput);

      // Execute node based on type
      const nodeResult = await this.executeNode(node, nodeInput);
      
      nodeResults[nodeId] = nodeResult.output;
      totalCreditsUsed += nodeResult.creditsUsed || 0;
    }

    // Find end node result or use last executed node
    const endNode = nodes.find(node => node.type === "end");
    let finalOutput;
    if (endNode) {
      finalOutput = nodeResults[endNode.id];
    } else {
      // Use the last executed node's result
      const lastNodeId = executionOrder[executionOrder.length - 1];
      finalOutput = nodeResults[lastNodeId];
    }
    
    console.log("Final workflow output:", finalOutput);

    return {
      output: finalOutput,
      creditsUsed: totalCreditsUsed,
    };
  }

  private async executeNode(
    node: WorkflowNode,
    input: any
  ): Promise<{ output: any; creditsUsed?: number }> {
    switch (node.type) {
      case "start":
        return { output: input };

      case "end":
        return { output: input };

      case "ai_agent":
        // Execute AI agent using the new AI services
        const agentResult = await executeAIAgent(node.data.agentId, input);
        return {
          output: agentResult,
          creditsUsed: 5, // Standard credit cost for AI agent execution
        };

      case "ai-text-processor":
        const textResult = await openaiService.processText(
          node.data.prompt || "Process this text:",
          typeof input === "string" ? input : JSON.stringify(input),
          {
            model: node.data.model,
            maxTokens: node.data.maxTokens,
            temperature: node.data.temperature,
          }
        );
        return {
          output: textResult.output,
          creditsUsed: openaiService.calculateCreditsUsed(textResult.tokensUsed),
        };

      case "ai-sentiment-analyzer":
        const sentimentResult = await openaiService.analyzeSentiment(
          typeof input === "string" ? input : JSON.stringify(input)
        );
        return {
          output: sentimentResult,
          creditsUsed: openaiService.calculateCreditsUsed(sentimentResult.tokensUsed),
        };

      case "ai-summarizer":
        const summaryResult = await openaiService.summarizeText(
          typeof input === "string" ? input : JSON.stringify(input),
          node.data.maxWords || 100
        );
        return {
          output: summaryResult.summary,
          creditsUsed: openaiService.calculateCreditsUsed(summaryResult.tokensUsed),
        };

      case "ai-content-generator":
        const contentResult = await openaiService.generateContent(
          node.data.contentType || "article",
          node.data.topic || "general",
          node.data.requirements || ""
        );
        return {
          output: contentResult.content,
          creditsUsed: openaiService.calculateCreditsUsed(contentResult.tokensUsed),
        };

      case "text-filter":
        const filtered = this.filterText(input, node.data.criteria || {});
        return { output: filtered };

      case "data-transformer":
        const transformed = this.transformData(input, node.data.transformation || {});
        return { output: transformed };

      case "condition":
        const conditionResult = this.evaluateCondition(input, node.data.condition || "");
        return { output: conditionResult };

      case "aiAgent":
        // Execute the AI agent using the agent ID from node data
        console.log(`Executing AI Agent: ${node.data.agentId}, Input:`, input);
        const aiAgentResult = await executeAIAgent(
          node.data.agentId || "decision-agent",
          typeof input === "string" ? input : JSON.stringify(input)
        );
        console.log(`AI Agent Result:`, aiAgentResult);
        return {
          output: aiAgentResult, // The AI agent result IS the output
          creditsUsed: 10, // Default credits for now
        };

      default:
        throw new Error(`Unsupported node type: ${node.type}`);
    }
  }

  private getNodeInput(
    node: WorkflowNode,
    edges: WorkflowEdge[],
    nodeResults: Record<string, any>,
    initialInput: any
  ): any {
    // Find incoming edges to this node
    const incomingEdges = edges.filter(edge => edge.target === node.id);
    
    if (incomingEdges.length === 0) {
      return initialInput;
    }

    if (incomingEdges.length === 1) {
      const sourceId = incomingEdges[0].source;
      return nodeResults[sourceId] || initialInput;
    }

    // Multiple inputs - combine them
    const inputs: Record<string, any> = {};
    for (const edge of incomingEdges) {
      const sourceId = edge.source;
      inputs[sourceId] = nodeResults[sourceId];
    }
    return inputs;
  }

  private getExecutionOrder(
    nodes: WorkflowNode[],
    edges: WorkflowEdge[],
    startNodeId: string
  ): string[] {
    const visited = new Set<string>();
    const order: string[] = [];

    const visit = (nodeId: string) => {
      if (visited.has(nodeId)) return;
      visited.add(nodeId);

      // Visit all target nodes of this node
      const outgoingEdges = edges.filter(edge => edge.source === nodeId);
      for (const edge of outgoingEdges) {
        visit(edge.target);
      }

      order.unshift(nodeId);
    };

    visit(startNodeId);
    return order;
  }

  private filterText(input: any, criteria: any): any {
    const text = typeof input === "string" ? input : JSON.stringify(input);
    
    if (criteria.minLength && text.length < criteria.minLength) {
      return null;
    }
    
    if (criteria.maxLength && text.length > criteria.maxLength) {
      return text.substring(0, criteria.maxLength);
    }
    
    if (criteria.contains && !text.toLowerCase().includes(criteria.contains.toLowerCase())) {
      return null;
    }
    
    return input;
  }

  private transformData(input: any, transformation: any): any {
    if (transformation.type === "uppercase" && typeof input === "string") {
      return input.toUpperCase();
    }
    
    if (transformation.type === "lowercase" && typeof input === "string") {
      return input.toLowerCase();
    }
    
    if (transformation.type === "extract_field" && typeof input === "object") {
      return input[transformation.field];
    }
    
    return input;
  }

  private evaluateCondition(input: any, condition: string): any {
    // Simple condition evaluation
    try {
      const value = typeof input === "string" ? input : JSON.stringify(input);
      
      if (condition.includes("length >")) {
        const threshold = parseInt(condition.split("length >")[1].trim());
        return value.length > threshold;
      }
      
      if (condition.includes("contains")) {
        const searchTerm = condition.split("contains")[1].trim().replace(/['"]/g, "");
        return value.toLowerCase().includes(searchTerm.toLowerCase());
      }
      
      return true;
    } catch {
      return false;
    }
  }
}

export const workflowEngine = new WorkflowEngine();
