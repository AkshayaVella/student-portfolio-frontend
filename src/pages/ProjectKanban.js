import React, { useEffect, useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import "./ProjectKanban.css";

function ProjectKanban() {

  const [columns, setColumns] = useState({
    todo: { title: "🟥 Not Started", items: [] },
    progress: { title: "🟨 In Progress", items: [] },
    done: { title: "🟩 Completed", items: [] },
  });

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8081/api/kanban")
      .then((res) => res.json())
      .then((data) => {
        setColumns({
          todo: {
            title: "🟥 Not Started",
            items: data.todo || [],
          },
          progress: {
            title: "🟨 In Progress",
            items: data.progress || [],
          },
          done: {
            title: "🟩 Completed",
            items: data.done || [],
          },
        });
      })
      .catch((err) => console.error(err));
  }, []);

  // ✅ DRAG & DROP
  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const sourceColId = result.source.droppableId;
    const destColId = result.destination.droppableId;

    const sourceCol = columns[sourceColId];
    const destCol = columns[destColId];

    const draggedItem = sourceCol.items[result.source.index];

    // REMOVE FROM SOURCE
    sourceCol.items.splice(result.source.index, 1);

    // ADD TO DESTINATION
    destCol.items.splice(result.destination.index, 0, draggedItem);

    setColumns({ ...columns });

    // 🔥 UPDATE BACKEND STATUS
    try {
      await fetch(`http://localhost:8081/api/kanban/${draggedItem.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: draggedItem.name,
          status: destColId,
        }),
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="kanban-wrapper">
      <h1 className="kanban-title">🏗 Project Kanban Board</h1>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="kanban-board">
          {Object.entries(columns).map(([id, column]) => (
            <Droppable droppableId={id} key={id}>
              {(provided) => (
                <div
                  className="kanban-column"
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                >
                  <h2>{column.title}</h2>

                  {column.items.map((item, index) => (
                    <Draggable
                      draggableId={String(item.id)}
                      index={index}
                      key={item.id}
                    >
                      {(provided) => (
                        <div
                          className="kanban-item"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          {item.name}
                        </div>
                      )}
                    </Draggable>
                  ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

export default ProjectKanban;