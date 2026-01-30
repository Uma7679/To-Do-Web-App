package com.umakant.todoapp.repository;

import com.umakant.todoapp.entity.Board;
import com.umakant.todoapp.entity.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    List<Todo> findByBoard(Board board);
}
