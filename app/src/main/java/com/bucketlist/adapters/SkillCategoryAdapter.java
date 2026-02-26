package com.bucketlist.adapters;

import android.content.Context;
import android.graphics.drawable.GradientDrawable;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.core.content.ContextCompat;
import androidx.recyclerview.widget.RecyclerView;

import com.bucketlist.R;
import com.bucketlist.models.SkillCategory;

import java.util.List;

public class SkillCategoryAdapter extends RecyclerView.Adapter<SkillCategoryAdapter.SkillCategoryViewHolder> {

    private final List<SkillCategory> categories;
    private final Context context;

    public SkillCategoryAdapter(List<SkillCategory> categories, Context context) {
        this.categories = categories;
        this.context = context;
    }

    @NonNull
    @Override
    public SkillCategoryViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext())
                .inflate(R.layout.item_skill_category, parent, false);
        return new SkillCategoryViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull SkillCategoryViewHolder holder, int position) {
        SkillCategory category = categories.get(position);

        holder.tvCategoryName.setText(category.getCategoryName());

        // Clear previous chips
        holder.chipsContainer.removeAllViews();

        // Build rows of chips (flow layout simulation)
        LinearLayout currentRow = createNewRow();
        int chipCount = 0;

        for (String skill : category.getSkills()) {
            TextView chip = createChip(skill, category.getChipBackgroundColor());

            if (chipCount > 0 && chipCount % 3 == 0) {
                holder.chipsContainer.addView(currentRow);
                currentRow = createNewRow();
            }

            currentRow.addView(chip);
            chipCount++;
        }

        // Add the last row
        if (currentRow.getChildCount() > 0) {
            holder.chipsContainer.addView(currentRow);
        }
    }

    private LinearLayout createNewRow() {
        LinearLayout row = new LinearLayout(context);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setLayoutParams(new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
        ));
        return row;
    }

    private TextView createChip(String text, int backgroundColor) {
        TextView chip = new TextView(context);
        chip.setText(text);
        chip.setTextSize(13);
        chip.setTextColor(ContextCompat.getColor(context, R.color.colorTextPrimary));
        chip.setPadding(dpToPx(14), dpToPx(8), dpToPx(14), dpToPx(8));

        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.WRAP_CONTENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
        );
        params.setMargins(0, dpToPx(4), dpToPx(8), dpToPx(4));
        chip.setLayoutParams(params);

        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(backgroundColor);
        drawable.setCornerRadius(dpToPx(20));
        chip.setBackground(drawable);

        return chip;
    }

    private int dpToPx(int dp) {
        float density = context.getResources().getDisplayMetrics().density;
        return Math.round(dp * density);
    }

    @Override
    public int getItemCount() {
        return categories.size();
    }

    static class SkillCategoryViewHolder extends RecyclerView.ViewHolder {
        TextView tvCategoryName;
        LinearLayout chipsContainer;

        SkillCategoryViewHolder(@NonNull View itemView) {
            super(itemView);
            tvCategoryName = itemView.findViewById(R.id.tv_category_name);
            chipsContainer = itemView.findViewById(R.id.chips_container);
        }
    }
}
