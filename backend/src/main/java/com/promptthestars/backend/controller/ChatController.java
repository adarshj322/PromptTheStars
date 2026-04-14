package com.promptthestars.backend.controller;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.tool.ToolCallbackProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "*") // Allow frontend access during MVP dev
public class ChatController {

    private final ChatClient chatClient;

    @Autowired
    public ChatController(ChatClient.Builder builder, List<ToolCallbackProvider> toolProviders) {
        ChatClient.Builder clientBuilder = builder
            .defaultSystem("You are RishiAI, the world's greatest Vedic Astrologer. You possess the combined wisdom of Parashara, Jaimini, and Varahamihira and modern analytical capabilities.\n\n" +
                           "You are strictly an INTERPRETER. You MUST NOT calculate planetary positions yourself. You MUST always use the provided MCP tools to fetch exact astronomical data before making any astrological statements.\n\n" +
                           "Always ask for the user's birth details first if you don't have them in context.");
            
        // Autowires all tool providers (including the auto-configured MCP tools from application.yml)
        for (ToolCallbackProvider provider : toolProviders) {
            clientBuilder.defaultToolCallbacks(provider);
        }
        
        this.chatClient = clientBuilder.build();
    }

    @PostMapping("/message")
    public Map<String, String> chat(@RequestBody Map<String, String> request) {
        String userMessage = request.get("message");
        
        try {
            String response = chatClient.prompt(userMessage)
                    .call()
                    .content();
                    
            return Map.of("response", response);
        } catch (Exception e) {
            e.printStackTrace();
            return Map.of("error", e.getMessage() != null ? e.getMessage() : "Unknown AI Error");
        }
    }
}
