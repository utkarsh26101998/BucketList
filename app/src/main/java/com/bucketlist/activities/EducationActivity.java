package com.bucketlist.activities;

import androidx.appcompat.app.AppCompatActivity;

import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import com.bucketlist.R;

public class EducationActivity extends AppCompatActivity {

    private static final String[] COURSEWORK = {
            "Data Structures",
            "Algorithms",
            "Operating Systems",
            "DBMS",
            "Distributed Systems"
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_education);

        Button btnBack = findViewById(R.id.btn_back_education);
        btnBack.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                finish();
            }
        });

        LinearLayout courseworkContainer = findViewById(R.id.coursework_container);
        LayoutInflater inflater = LayoutInflater.from(this);

        for (String course : COURSEWORK) {
            View itemView = inflater.inflate(R.layout.item_coursework, courseworkContainer, false);
            TextView tvName = itemView.findViewById(R.id.tv_coursework_name);
            tvName.setText(course);
            courseworkContainer.addView(itemView);
        }
    }
}
