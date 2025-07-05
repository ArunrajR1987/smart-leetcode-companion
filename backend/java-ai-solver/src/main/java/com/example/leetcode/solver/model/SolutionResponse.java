package com.example.leetcode.solver.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SolutionResponse {
    private String code;
    private String explanation;
    private String complexityAnalysis;
}