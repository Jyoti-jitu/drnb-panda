import BookAppointmentContent from "./BookingContent";

type SearchParams = Promise<{ service?: string | string[]; location?: string | string[] }>;

export default async function BookAppointmentPage({ searchParams }: { searchParams: SearchParams }) {
  const query = await searchParams;
  return <BookAppointmentContent
    preselectedService={typeof query.service === "string" ? query.service : undefined}
    preselectedLocation={typeof query.location === "string" ? query.location : undefined}
  />;
}
