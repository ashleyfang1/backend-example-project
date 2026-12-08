import _ from 'lodash';
import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';
import { readJson, error, isValidDate } from '@/lib/utils';

//2 routes in one route handler, these retrieve data and add new rows

export async function GET() {
  const data = await sql`
      SELECT * FROM assignments ORDER BY due_date
  `;

  return Response.json({ rows: data }, { status: 200 });
}

export async function POST (request) {
    const body = await readJson(request);
    if (!body) return error('request must be in json!', 400);
    
    const name = body.name;
    const category = body.category;
    const dueDate = body.due_date;
    const isPriority = body.is_priority ?? false; //makes it optional

    if (!name) return error('must have name', 400);
    if (!category) return error('must have category', 400);
    if (!isValidDate(dueDate)) return error('must have deu date', 400);
    if (!_.isBoolean(isPriority)) return error('must mark if priority', 400);

    //using sql to interaeact with the databse, remember to differentiate your column names vs javascript variables
    const [assignment] = await sql`
    INSERT INTO assignments (name, category, due_date, is_priority) 
    VALUES (${name}, ${category}, ${dueDate}, ${isPriority}) 
    RETURNING *
  `;
    
    return Response.json(assignment, { status: 201 });
}