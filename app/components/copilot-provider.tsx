"use client";

import { CopilotKit } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";

interface CopilotProviderProps {
  children: React.ReactNode;
}

export function CopilotProvider({ children }: CopilotProviderProps) {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit">
      {children}
      <CopilotPopup
        instructions="You are a helpful assistant. You can answer questions and help with tasks."
        labels={{
          title: "AI Assistant",
          initial: "Hi! How can I help you today?",
          placeholder: "Ask me anything...",
        }}
        defaultOpen={false}
      />
    </CopilotKit>
  );
}
