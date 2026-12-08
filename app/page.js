'use client';

import { useState, useEffect } from 'react';import Image from "next/image";

export default function Home() {
  const [assignments, setAssignments] = useState([]);
    async function loadAssignments() {
        const response = await fetch('/assignments');
        const data = await response.json();

        setAssignments(data.rows);
    }

    async function finishAssignment(id) {
      await fetch(`/assignments/${id}`, {
          method: 'PATCH',
          headers: {
              'Content-Type': 'application/json'
          },
          body: JSON.stringify({
              is_finished: true
          })
      });
  
      await loadAssignments();
  }

    useEffect(() => {
        loadAssignments();
    }, []);

    return (
      <main>
          <h1>Assignment Tracker</h1>

          {assignments.map(assignment => (
              <div key={assignment.id}>
                  <h3>{assignment.name}</h3>

                  <p>class: {assignment.category}</p>

                  <p>due date: {assignment.due_date}</p>

                  <p>
                      {assignment.is_finished
                          ? 'Completed'
                          : 'Incomplete'}
                  </p>

                  <button
                      onClick={() => finishAssignment(assignment.id)}
                      disabled={assignment.is_finished}
                  >
                      Mark as finished
                  </button>

                  <hr />
              </div>
          ))}
      </main>
  );
}
