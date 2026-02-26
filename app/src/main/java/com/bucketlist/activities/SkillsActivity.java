package com.bucketlist.activities;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import android.os.Bundle;
import android.view.View;
import android.widget.Button;

import com.bucketlist.R;
import com.bucketlist.adapters.SkillCategoryAdapter;
import com.bucketlist.models.SkillCategory;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class SkillsActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_skills);

        Button btnBack = findViewById(R.id.btn_back_skills);
        btnBack.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                finish();
            }
        });

        RecyclerView rvSkills = findViewById(R.id.rv_skills);
        rvSkills.setLayoutManager(new LinearLayoutManager(this));
        rvSkills.setHasFixedSize(false);

        List<SkillCategory> categories = buildSkillsData();
        SkillCategoryAdapter adapter = new SkillCategoryAdapter(categories, this);
        rvSkills.setAdapter(adapter);
    }

    private List<SkillCategory> buildSkillsData() {
        List<SkillCategory> list = new ArrayList<>();

        list.add(new SkillCategory(
                "Languages & Frameworks",
                Arrays.asList("Java (8, 11, 17, 21)", "Spring", "Spring Boot", "Hibernate", "JavaScript", "React"),
                ContextCompat.getColor(this, R.color.chipBackgroundLanguages)
        ));

        list.add(new SkillCategory(
                "Databases & Caching",
                Arrays.asList("MySQL", "PostgreSQL", "MongoDB", "Redis", "Aerospike", "Oracle DB"),
                ContextCompat.getColor(this, R.color.chipBackgroundDatabases)
        ));

        list.add(new SkillCategory(
                "Messaging & Streaming",
                Arrays.asList("Kafka", "Debezium (CDC)", "RabbitMQ", "Solace"),
                ContextCompat.getColor(this, R.color.chipBackgroundMessaging)
        ));

        list.add(new SkillCategory(
                "Cloud & DevOps",
                Arrays.asList("AWS", "OCP", "Docker", "Jenkins", "Git", "Maven", "Grafana", "Zabbix", "Prometheus", "Visual VM", "JMeter"),
                ContextCompat.getColor(this, R.color.chipBackgroundCloud)
        ));

        list.add(new SkillCategory(
                "Architecture",
                Arrays.asList("REST APIs", "Microservices", "Event-Driven Systems", "System Design"),
                ContextCompat.getColor(this, R.color.chipBackgroundArchitecture)
        ));

        return list;
    }
}
