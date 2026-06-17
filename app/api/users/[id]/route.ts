import { users } from "@/app/lib/users";


type UserRouteParams = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(_request: Request, { params }: UserRouteParams) {
    const { id } = await params;

    const userId = Number(id);

    if (Number.isNaN(userId)) {
        return Response.json(
            {
                error: "Invalid user ID.",
            },
            {
                status: 400,
            }
        );
    }

    const user = users.find((item) => item.id === userId);

    if (!user) {
        return Response.json(
            {
                error: "User not found.",
            },
            {
                status: 404,
            }
        );
    }

    return Response.json({
        user,
    });
}