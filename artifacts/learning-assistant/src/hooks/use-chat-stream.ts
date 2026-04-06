import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getGetOpenaiConversationQueryKey } from "@workspace/api-client-react";

export type LimitError = { type: "MESSAGE_LIMIT"; used: number; limit: number; plan: string } | null;

export function useChatStream(conversationId: number) {
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");
  const [limitError, setLimitError] = useState<LimitError>(null);
  const queryClient = useQueryClient();

  const sendMessage = async (content: string, imageFile?: File) => {
    setIsStreaming(true);
    setStreamedText("");
    setLimitError(null);
    
    try {
      let url = `/api/openai/conversations/${conversationId}/messages`;
      let body: any = { content };
      
      if (imageFile) {
        url = `/api/openai/conversations/${conversationId}/image-messages`;
        const base64 = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve((reader.result as string).split(",")[1]);
          reader.readAsDataURL(imageFile);
        });
        body = {
          content,
          imageBase64: base64,
          mimeType: imageFile.type,
        };
      }

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        credentials: "include"
      });

      if (response.status === 429) {
        const err = await response.json();
        if (err.error === "MESSAGE_LIMIT") {
          setLimitError({ type: "MESSAGE_LIMIT", used: err.used, limit: err.limit, plan: err.plan });
        }
        return;
      }

      if (!response.ok) throw new Error("Failed to send message");

      const reader = response.body?.getReader();
      if (!reader) return;
      const decoder = new TextDecoder();
      
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");
        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.done) break;
              if (data.content) {
                setStreamedText(prev => prev + data.content);
              }
            } catch (e) {
              // Ignore partial JSON
            }
          }
        }
      }
    } finally {
      setIsStreaming(false);
      queryClient.invalidateQueries({ queryKey: getGetOpenaiConversationQueryKey(conversationId) });
      setStreamedText("");
    }
  };

  const clearLimitError = () => setLimitError(null);

  return { sendMessage, isStreaming, streamedText, limitError, clearLimitError };
}
