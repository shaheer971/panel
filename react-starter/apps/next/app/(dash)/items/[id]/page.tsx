import { ItemShowPage } from '@starter/ui/pages';

export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <ItemShowPage id={id} />;
}
