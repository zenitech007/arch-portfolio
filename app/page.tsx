import ProfileHeader from '@/components/ProfileHeader';
import IntroSidebar from '@/components/IntroSidebar';
import ProjectCalculator from '@/components/ProjectCalculator';
import CreatePost from '@/components/CreatePost';
import Post from '@/components/Post';
import { portfolioProjects } from '@/lib/data';

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto pb-10">
      <ProfileHeader />

      <div className="flex flex-col md:flex-row gap-4 mt-4 px-2 md:px-0">
        {/* Left Column */}
        <div className="w-full md:w-2/5 flex flex-col gap-4">
          <IntroSidebar />

          {/* 2. Drop the calculator right here under the IntroSidebar */}
          <ProjectCalculator />
        </div>

        {/* Right Column (Feed) */}
        <div className="w-full md:w-3/5 flex flex-col gap-4">
          <CreatePost />

          {/* Map through your projects dynamically */}
          {portfolioProjects.map((project) => (
            <Post
              key={project.id}
              {...project}
            />
          ))}
        </div>
      </div>
    </main>
  );
}