package com.umakant.todoapp.controller;

import com.umakant.todoapp.entity.Board;
import com.umakant.todoapp.entity.Todo;
import com.umakant.todoapp.entity.User;
import com.umakant.todoapp.repository.BoardRepository;
import com.umakant.todoapp.repository.TodoRepository;
import com.umakant.todoapp.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/todos")
public class TodoController {
    private final TodoRepository todoRepo;
    private final BoardRepository boardRepo;
    private final UserRepository userRepo;

    public TodoController(TodoRepository todoRepo,
                          BoardRepository boardRepo,
                          UserRepository userRepo) {
        this.todoRepo = todoRepo;
        this.boardRepo = boardRepo;
        this.userRepo = userRepo;
    }

    @PostMapping
    public Todo createTodo(@RequestParam Long boardId,
                           @RequestBody Todo todo,
                           Principal principal) {

        User user = userRepo.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Board board = boardRepo.findById(boardId)
                .orElseThrow(() -> new RuntimeException("Board not found"));

        if (!board.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }

        todo.setBoard(board);
        return todoRepo.save(todo);
    }

    @GetMapping("/{boardId}")
    public List<Todo> getTodos(@PathVariable Long boardId,
                               Principal principal) {

        User user = userRepo.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Board board = boardRepo.findById(boardId)
                .orElseThrow(() -> new RuntimeException("Board not found"));

        if (!board.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("Access denied");
        }

        return todoRepo.findByBoard(board);
    }
}
