import { getTotalAspirationsCount } from '@/lib/actions';
import { HomeClientView } from '@/components/home-client-view';

// Revalidate the page every 60 seconds to keep stats fresh
export const revalidate = 60; 

export default async function Home() {
    const totalAspirations = await getTotalAspirationsCount();
    return <HomeClientView totalAspirations={totalAspirations} />;
}
