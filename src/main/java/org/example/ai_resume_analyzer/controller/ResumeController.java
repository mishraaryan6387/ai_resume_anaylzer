package org.example.ai_resume_analyzer.controller;

import org.example.ai_resume_analyzer.dto.AnalysisResponse;
import org.example.ai_resume_analyzer.services.ResumeParserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public class ResumeController<AiAnalysisService> {

    @RestController
    @RequestMapping("/api/resume")
    @CrossOrigin(origins = "http://localhost:5173")
    public class ResumeController {

        private final ResumeParserService parserService;
        private final AiAnalysisService aiService;

        public ResumeController(ResumeParserService parserService, AiAnalysisService aiService) {
            this.parserService = parserService;
            this.aiService = aiService;
        }

        @PostMapping("/analyze")
        public ResponseEntity<AnalysisResponse.AnalysisResponse> analyze(
                @RequestParam("file") MultipartFile file,
                @RequestParam("jobDescription") String jobDescription) throws IOException {
            String resumeText = parserService.extractText(file);
            AnalysisResponse.AnalysisResponse result = aiService.analyzeResume(resumeText, jobDescription);
            return ResponseEntity.ok(result);
        }
    }
}
