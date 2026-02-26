package com.bucketlist.activities;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import android.os.Bundle;
import android.view.View;
import android.widget.Button;

import com.bucketlist.R;
import com.bucketlist.adapters.ExperienceAdapter;
import com.bucketlist.models.Experience;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ExperienceActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_experience);

        Button btnBack = findViewById(R.id.btn_back_experience);
        btnBack.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                finish();
            }
        });

        RecyclerView rvExperience = findViewById(R.id.rv_experience);
        rvExperience.setLayoutManager(new LinearLayoutManager(this));
        rvExperience.setHasFixedSize(false);

        List<Experience> experiences = buildExperienceData();
        ExperienceAdapter adapter = new ExperienceAdapter(experiences, this);
        rvExperience.setAdapter(adapter);
    }

    private List<Experience> buildExperienceData() {
        List<Experience> list = new ArrayList<>();

        // --- Airtel ---
        List<Experience.Project> airtelProjects = new ArrayList<>();

        airtelProjects.add(new Experience.Project(
                "Cache Fault Tolerance & High-Throughput APIs",
                Arrays.asList(
                        "Designed and implemented Redis-based caching with fallback strategies for subscriber, recharge, and order APIs, ensuring high availability during cache or downstream service degradation.",
                        "Refactored latency-critical Airtel APIs using optimized SQL queries, asynchronous processing, and cache invalidation, reducing response time from 30s to <1s under 80K+ peak requests.",
                        "Tuned cache eviction, TTLs and hot-key handling for better performance, improving cache hit ratio."
                )
        ));

        airtelProjects.add(new Experience.Project(
                "Prepaid SIM Purchase & Activation Platform",
                Arrays.asList(
                        "Designed and developed Spring Boot microservices responsible for end-to-end prepaid SIM acquisition flow, including plan selection, KYC validation, and SIM activation.",
                        "Optimized database operations and introduced Redis-based session caching, improving activation flow latency by 45% and supporting 100K+ daily user requests."
                )
        ));

        airtelProjects.add(new Experience.Project(
                "Event-Driven Billing & Notification System",
                Arrays.asList(
                        "Architected Kafka-based asynchronous workflows for billing, invoicing and notifications processing 1M+ events/day.",
                        "Implemented retry policies, DLQs, and idempotent consumers, reducing message loss and reprocessing incidents by 40%.",
                        "Improved system decoupling, enabling independent scaling of billing and notification services."
                )
        ));

        airtelProjects.add(new Experience.Project(
                "PWD Complaint Management Portal",
                Arrays.asList(
                        "Developed Spring Boot modules for complaint registration, status tracking, and automated notifications to registered PWD customer numbers.",
                        "Implemented the Observer design pattern to trigger real-time SMS/notification updates on complaint status changes."
                )
        ));

        list.add(new Experience(
                "Airtel",
                "Senior Manager",
                "Gurugram, India",
                "June 2024 \u2013 Present",
                ContextCompat.getColor(this, R.color.colorAirtel),
                airtelProjects
        ));

        // --- Naukri.com ---
        List<Experience.Project> naukriProjects = new ArrayList<>();

        naukriProjects.add(new Experience.Project(
                "Generic OTP & Authentication Platform",
                Arrays.asList(
                        "Designed a centralized OTP service supporting login, signup, and recovery flows with 500K+ requests/day.",
                        "Added Redis caching, throttling, and rate limits, improving OTP delivery by 35% and reducing support tickets by 25%.",
                        "Used Debezium MySQL connector for real-time CDC-based audit logging of authentication activities, improving traceability and compliance reporting."
                )
        ));

        naukriProjects.add(new Experience.Project(
                "RMJ \u2013 Recruiter Mail Delivery Platform",
                Arrays.asList(
                        "Built backend workflows to send hiring-related mail campaigns from recruiters to job seekers, scaling to 45M+ emails/day.",
                        "Optimized batching, queueing, and SMTP delivery pipelines to ensure high throughput and reliable mail dispatch."
                )
        ));

        naukriProjects.add(new Experience.Project(
                "Profile Data Consistency & Sync Services",
                Arrays.asList(
                        "Developed asynchronous background sync services to propagate profile updates across dependent systems.",
                        "Implemented data validation, reconciliation checks, and idempotent updates.",
                        "Reduced stale/inconsistent data issues by 20%."
                )
        ));

        list.add(new Experience(
                "Naukri.com",
                "Senior Software Engineer",
                "Noida, India",
                "Dec 2022 \u2013 Jun 2024",
                ContextCompat.getColor(this, R.color.colorNaukri),
                naukriProjects
        ));

        // --- TCS ---
        List<Experience.Project> tcsProjects = new ArrayList<>();

        tcsProjects.add(new Experience.Project(
                "User Activity Tracking, Audit & Profile Sync Services",
                Arrays.asList(
                        "Designed Kafka-based event pipelines and idempotent consumers with retries, improving audit reliability and reducing data mismatches by 30%.",
                        "Developed asynchronous background sync services with reconciliation checks, reducing stale data issues by 20%."
                )
        ));

        list.add(new Experience(
                "TCS",
                "System Engineer",
                "India",
                "Jul 2019 \u2013 Dec 2022",
                ContextCompat.getColor(this, R.color.colorTCS),
                tcsProjects
        ));

        return list;
    }
}
