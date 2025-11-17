import PageLayout from '../../components/jobseeker/shared/PageLayout'
import PageContainer from '../../components/jobseeker/shared/PageContainer'
import WelcomeBanner from '../../components/jobseeker/feed/WelcomeBanner'
import FeedPostsList from '../../components/jobseeker/feed/FeedPostsList'
import RightPanelCards from '../../components/jobseeker/feed/RightPanelCards'

export default function FeedPage() {
  return (
    <PageLayout>
      <PageContainer maxWidth="7xl">
        <WelcomeBanner />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="lg:col-span-2">
            <FeedPostsList />
          </div>
          
          <div className="lg:col-span-1">
            <RightPanelCards />
          </div>
        </div>
      </PageContainer>
    </PageLayout>
  )
}
