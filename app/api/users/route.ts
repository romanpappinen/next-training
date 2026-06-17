import { users, type User } from "../../lib/users";

type CreateUserBody = {
    name?: string;
    email?: string;
};

export async function GET() {
    return Response.json({
        users,
    });
}

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as CreateUserBody;

        const name = body.name?.trim();
        const email = body.email?.trim();

        if (!name || !email) {
            return Response.json(
                {
                    error: "Name and email are required.",
                },
                {
                    status: 400,
                }
            );
        }

        const newUser: User = {
            id: users.length + 1,
            name,
            email,
        };

        users.push(newUser);

        return Response.json(
            {
                success: true,
                user: newUser,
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