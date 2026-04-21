package com.promptthestars.backend.controller;

import com.promptthestars.backend.model.JournalEntry;
import com.promptthestars.backend.repository.JournalEntryRepository;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/journal")
@CrossOrigin(origins = "*") // Allows Angular frontend to connect
public class JournalController {

    private final JournalEntryRepository repository;
    private final VectorStore vectorStore;
    private final org.springframework.ai.chat.client.ChatClient chatClient;

    public JournalController(JournalEntryRepository repository, VectorStore vectorStore, org.springframework.ai.chat.client.ChatClient.Builder chatClientBuilder) {
        this.repository = repository;
        this.vectorStore = vectorStore;
        this.chatClient = chatClientBuilder.build();
    }

    @PostMapping
    public Map<String, String> addEntry(@RequestBody JournalEntryRequest request) {
        // 1. Save relationally for UI display
        JournalEntry entry = new JournalEntry();
        entry.setContent(request.content());
        
        // Auto-generate semantic tags using the LLM for better RAG retrieval
        try {
            String tagPrompt = "Extract 2-3 concise keyword tags (comma separated, no quotes or bullets) representing the core theme or emotion of this journal entry: " + request.content();
            String tagResponse = chatClient.prompt(tagPrompt).call().content();
            
            if (tagResponse != null && !tagResponse.isBlank()) {
                List<String> generatedTags = java.util.Arrays.stream(tagResponse.split(","))
                                        .map(String::trim)
                                        .filter(t -> !t.isEmpty())
                                        .toList();
                entry.setTags(generatedTags);
            }
        } catch (Exception e) {
            System.err.println("Tag generation failed, continuing without tags: " + e.getMessage());
        }
        // Future Note: In Iteration 4 (User Profiles), we will augment these semantic tags 
        // with real-time planetary transits using the MCP tools.

        repository.save(entry);

        // 2. Map into Spring AI Document for RAG Memory
        Map<String, Object> metadata = new HashMap<>();
        metadata.put("type", "journal");
        if (entry.getTags() != null) {
            metadata.put("tags", String.join(", ", entry.getTags()));
        }
        
        Document doc = new Document(request.content(), metadata);
        vectorStore.add(List.of(doc));

        return Map.of("status", "success", "message", "Memory recorded in DB and VectorStore.");
    }

    public record JournalEntryRequest(String content) {}
}
