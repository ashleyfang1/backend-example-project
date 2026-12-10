'use client';

import { useState, useEffect } from 'react';import Image from "next/image";

export default function Home() {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [isPriority, setIsPriority] = useState(false);
    const [assignments, setAssignments] = useState([]);

    async function loadAssignments() {
        const response = await fetch('/api/assignments');
        const data = await response.json();

        setAssignments(data.rows);
    }

    async function addAssignment(event) {
        event.preventDefault();
    
        const response = await fetch('/api/assignments', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: name,
                category: category,
                due_date: dueDate,
                is_priority: isPriority
            })
        });
    
        if (!response.ok) {
            alert('Failed to add assignment');
            return;
        }
    
        setName('');
        setCategory('');
        setDueDate('');
        setIsPriority(false);
    
        await loadAssignments();
    }

    async function toggleAssignment(id, isFinished) {
        const response = await fetch(`/api/assignments/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                is_finished: isFinished
            })
        });
    
        if (!response.ok) {
            const errorMessage = await response.text();
        
            console.log('Status:', response.status);
            console.log('Error:', errorMessage);
        
            alert('Failed to update assignment: ' + response.status);
            return;
        }
    
        await loadAssignments();
    }
    async function deleteAssignment(id) {
        const response = await fetch(`/api/assignments/${id}`, {
            method: 'DELETE'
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
                    
                    <input
                    type="checkbox"
                    checked={assignment.is_finished}
                    onChange={e =>
                    toggleAssignment(assignment.id, e.target.checked)}
                    />
                    <button onClick={() => deleteAssignment(assignment.id)}>
                        Delete
                    </button>

                  <hr />
              </div>
          ))}
            <form onSubmit={addAssignment}>
                <input
                    placeholder="Assignment name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                />

                <input
                    placeholder="Class"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    required
                />

                <input
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    required
                />

                <label>
                    <input
                        type="checkbox"
                        checked={isPriority}
                        onChange={e => setIsPriority(e.target.checked)}
                    />
                    High priority
                </label>

                <button type="submit">Add assignment</button>
            </form> 
      </main>
  );
}
