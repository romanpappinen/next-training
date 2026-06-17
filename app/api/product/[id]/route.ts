type ProductRouteParams = {
    params: Promise<{
        id: string;
    }>;
};

export async function GET(_request: Request, { params }: ProductRouteParams) {
    const { id } = await params;

    return Response.json({
        id,
        name: `Product ${id}`,
        price: 29.99,
        description: `This is a test product product ${id}.`,
    });
}