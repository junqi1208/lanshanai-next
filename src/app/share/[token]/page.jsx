import SharePage from "@/page/share/index"

export default function ShareRoutePage({ params }) {
  return <SharePage token={params?.token || ""} />
}
