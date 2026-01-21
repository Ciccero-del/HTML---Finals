#include <iostream>
#include "raylib.h"
#include <string>
#include "Skill.h"
#include "SkillRoller.h"

int main()
{
    InitWindow(800, 450, "Skill Roll RPG");
    SetTargetFPS(60);

    while (!WindowShouldClose())
    {
        BeginDrawing();
        ClearBackground(BLACK);
        DrawText("Skill Roll RPG Engine", 200, 200, 20, RAYWHITE);
        EndDrawing();
    }

    CloseWindow();
    return 0;
}
