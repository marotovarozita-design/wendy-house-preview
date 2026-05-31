// Root app — assembles all sections
const App = () => (
  <div className="scroll-smooth">
    <TopBar />
    <Header />
    <main>
      <Hero />
      <AboutBlock />
      <RoomsSection />
      <ApproachSection />
      <MeetFamily />
      <PortraitsDrawn />
      <TestimonialsSection />
      <NoteFromTeam />
      <ParentInfoTeasers />
      <CommunitySection />
      <BookAVisit />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
