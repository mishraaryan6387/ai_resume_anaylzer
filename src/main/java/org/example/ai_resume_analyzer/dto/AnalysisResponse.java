package org.example.ai_resume_analyzer.dto;

import com.fasterxml.jackson.annotation.JsonPropertyDescription;
import java.util.List;

public class AnalysisResponse{
        @JsonPropertyDescription("ATS compatibility score from 0 to 100 based on job description alignment")
        int matchScore;

        @JsonPropertyDescription("Concise 2-3 sentence executive summary of candidate fit")
        String summary;

        @JsonPropertyDescription("Skills required by the job description that are clearly demonstrated in the resume")
        List<String> matchingSkills;

        @JsonPropertyDescription("Important skills or qualifications from the job description missing from the resume")
        List<String> missingSkills;

        @JsonPropertyDescription("Actionable bullet-point improvements to strengthen project impact and keyword alignment")
        List<String> improvementSuggestion;
        }