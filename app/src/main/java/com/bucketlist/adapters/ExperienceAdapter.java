package com.bucketlist.adapters;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import com.bucketlist.R;
import com.bucketlist.models.Experience;

import java.util.List;

public class ExperienceAdapter extends RecyclerView.Adapter<ExperienceAdapter.ExperienceViewHolder> {

    private final List<Experience> experiences;
    private final Context context;

    public ExperienceAdapter(List<Experience> experiences, Context context) {
        this.experiences = experiences;
        this.context = context;
    }

    @NonNull
    @Override
    public ExperienceViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
                .inflate(R.layout.item_experience, parent, false);
        return new ExperienceViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ExperienceViewHolder holder, int position) {
        Experience exp = experiences.get(position);

        holder.tvRole.setText(exp.getRole());
        holder.tvCompany.setText(exp.getCompany() + " \u2022 " + exp.getLocation());
        holder.tvDuration.setText(exp.getDuration());
        holder.accentStripe.setBackgroundColor(exp.getAccentColor());

        // Clear previous project views
        holder.projectsContainer.removeAllViews();

        LayoutInflater inflater = LayoutInflater.from(context);

        for (Experience.Project project : exp.getProjects()) {
            View projectView = inflater.inflate(R.layout.item_project, holder.projectsContainer, false);

            TextView tvProjectTitle = projectView.findViewById(R.id.tv_project_title);
            tvProjectTitle.setText(project.getTitle());

            LinearLayout bulletsContainer = projectView.findViewById(R.id.bullets_container);
            bulletsContainer.removeAllViews();

            for (String bullet : project.getBullets()) {
                View bulletView = inflater.inflate(R.layout.item_bullet, bulletsContainer, false);
                TextView tvBullet = bulletView.findViewById(R.id.tv_bullet_text);
                tvBullet.setText(bullet);
                bulletsContainer.addView(bulletView);
            }

            holder.projectsContainer.addView(projectView);
        }
    }

    @Override
    public int getItemCount() {
        return experiences.size();
    }

    static class ExperienceViewHolder extends RecyclerView.ViewHolder {
        TextView tvRole, tvCompany, tvDuration;
        View accentStripe;
        LinearLayout projectsContainer;

        ExperienceViewHolder(@NonNull View itemView) {
            super(itemView);
            tvRole = itemView.findViewById(R.id.tv_role);
            tvCompany = itemView.findViewById(R.id.tv_company);
            tvDuration = itemView.findViewById(R.id.tv_duration);
            accentStripe = itemView.findViewById(R.id.accent_stripe);
            projectsContainer = itemView.findViewById(R.id.projects_container);
        }
    }
}
