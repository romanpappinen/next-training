type ContactRequestBody = {
    name?: string;
    message?: string;
};

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as ContactRequestBody;

        const name = body.name?.trim();
        const message = body.message?.trim();

        if (!name || !message) {
            return Response.json(
                {
                    error: "Name and message are required.",
                },
                {
                    status: 400,
                }
            );
        }

        return Response.json(
            {
                success: true,
                message: `Thank you, ${name}. Message was received.`,
                data: {
                    name,
                    message,
                },
            },
            {
                status: 201,
            }
        );
    } catch {
        return Response.json(
            {
                error: "Invalid JSON body.",
            },
            {
                status: 400,
            }
        );
    }
}