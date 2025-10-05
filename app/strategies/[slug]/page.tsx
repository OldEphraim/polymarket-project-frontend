import ClientStrategyDetailPage from "./client-page"

export default async function StrategyDetailPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  const { slug } = await params
  
  return <ClientStrategyDetailPage slug={slug} />
}
