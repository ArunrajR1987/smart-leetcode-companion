package com.leetcode.solver.model;

import lombok.Data; // Requires Lombok dependency in pom.xml

@Data // Generates getters, setters, toString, equals, hashCode
public class ProblemRequest {
    private String problemUrl;
    private String problemDescription;
}