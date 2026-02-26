package com.bucketlist.models;

import java.util.List;

public class Experience {

    private String company;
    private String role;
    private String location;
    private String duration;
    private int accentColor;
    private List<Project> projects;

    public Experience(String company, String role, String location, String duration,
                      int accentColor, List<Project> projects) {
        this.company = company;
        this.role = role;
        this.location = location;
        this.duration = duration;
        this.accentColor = accentColor;
        this.projects = projects;
    }

    public String getCompany() { return company; }
    public String getRole() { return role; }
    public String getLocation() { return location; }
    public String getDuration() { return duration; }
    public int getAccentColor() { return accentColor; }
    public List<Project> getProjects() { return projects; }

    public static class Project {
        private String title;
        private List<String> bullets;

        public Project(String title, List<String> bullets) {
            this.title = title;
            this.bullets = bullets;
        }

        public String getTitle() { return title; }
        public List<String> getBullets() { return bullets; }
    }
}
