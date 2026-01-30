package com.umakant.todoapp.controller;

import com.umakant.todoapp.entity.Board;
import com.umakant.todoapp.entity.User;
import com.umakant.todoapp.repository.BoardRepository;
import com.umakant.todoapp.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/boards")
public class BoardController {
    private final BoardRepository boardRepo;
    private final UserRepository userRepo;

    public BoardController(BoardRepository boardRepo, UserRepository userRepo) {
        this.boardRepo = boardRepo;
        this.userRepo = userRepo;
    }

    @PostMapping
    public Board createBoard(@RequestParam String name, Principal principal) {

        User user = userRepo.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Board board = new Board();
        board.setName(name);
        board.setUser(user);

        return boardRepo.save(board);
    }

    @GetMapping
    public List<Board> getBoards(Principal principal) {
        User user = userRepo.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return boardRepo.findByUser(user);
    }
}
