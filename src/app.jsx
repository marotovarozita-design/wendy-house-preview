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
      <SafeguardingSection />
      <TestimonialsSection />
      <CommunitySection />
      <BabyRoomCTA />
      <ParentInfoTeasers />
      <BookAVisit />
      <Newsletter />
    </main>
    <Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
