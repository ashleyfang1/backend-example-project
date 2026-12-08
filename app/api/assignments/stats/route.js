export async function GET() {
    const assignments = await sql`
        SELECT * FROM assignments
    `;
    
    const total = _.size(assignments);
    const completed = _.size(_.filter(assignments, { is_finished: true }));
    const unfinished = const unfinished = _.size(_.reject(assignments, { is_finished: true }));
    const percentCompleted =

    return Response.json({
        total: total,
        completed: completed,
        unfinished: unfinished, 
        percentcompleted: percentCompleted,
    }, {status: 200});
}
