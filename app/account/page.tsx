import { Navigation } from "@/components/navigation"
import { SiteFooter } from "@/components/site-footer"
import { AccountView } from "@/components/account-view"

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <AccountView />
      <SiteFooter />
    </div>
  )
}
