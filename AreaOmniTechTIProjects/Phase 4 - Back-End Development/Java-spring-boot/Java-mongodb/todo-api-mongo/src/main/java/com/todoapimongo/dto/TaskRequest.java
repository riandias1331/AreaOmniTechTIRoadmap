package com.todoapimongo.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TaskRequest {

    @NotBlank(message = "Título é obrigatório")
    private String title;

    private String description;

    private boolean completed;
}
