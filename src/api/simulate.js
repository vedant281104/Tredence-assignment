export const simulateWorkflow = async (workflowJson) => {
  return {
    success: true,
    log: [
      "Simulation started",
      ...workflowJson.nodes.map((n) => `Executing: ${n.type} → ${n.data.title || n.id}`),
      "Workflow completed successfully"
    ]
  };
};
