import PageLayout from '../../components/jobseeker/shared/PageLayout'
import PageContainer from '../../components/jobseeker/shared/PageContainer'
import ProfileHeader from '../../components/jobseeker/profile/ProfileHeader'
import AboutMeSection from '../../components/jobseeker/profile/AboutMeSection'
import SkillsSection from '../../components/jobseeker/profile/SkillsSection'
import ExperienceTimeline from '../../components/jobseeker/profile/ExperienceTimeline'
import ProjectsGrid from '../../components/jobseeker/profile/ProjectsGrid'
import ResumeSection from '../../components/jobseeker/profile/ResumeSection'
import ProfilePostsSection from '../../components/jobseeker/profile/ProfilePostsSection'

export default function ProfilePage() {
  return (
    <PageLayout>
      <PageContainer maxWidth="7xl">
        <ProfileHeader />
        <div className="space-y-6 mt-6">
          <AboutMeSection />
          <SkillsSection />
          <ProfilePostsSection />
          <ExperienceTimeline />
          <ProjectsGrid />
          <ResumeSection />
        </div>
      </PageContainer>
    </PageLayout>
  )
}
