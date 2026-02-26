package com.bucketlist.models;

import java.util.List;

public class SkillCategory {

    private String categoryName;
    private List<String> skills;
    private int chipBackgroundColor;

    public SkillCategory(String categoryName, List<String> skills, int chipBackgroundColor) {
        this.categoryName = categoryName;
        this.skills = skills;
        this.chipBackgroundColor = chipBackgroundColor;
    }

    public String getCategoryName() { return categoryName; }
    public List<String> getSkills() { return skills; }
    public int getChipBackgroundColor() { return chipBackgroundColor; }
}
