import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ScrollTop from '../components/ScrollTop'
import VideoTour from '../components/VideoTour'
import SidebarNavigation from '../components/SidebarNavigation'

export default function ViaggiStudioClassicoPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />
      <div style={{ display: 'flex', minHeight: 'auto' }}>
        <SidebarNavigation category="classico" />

        <div style={{ flex: 1, padding: '60px 80px', backgroundColor: 'white' }}>
          <h1 style={{ fontSize: '56px', fontWeight: 900, color: '#001839', margin: '0 0 40px 0', lineHeight: 1.2 }}>
            Viaggi Studio – Classico
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            {[
              // Upcoming trips: names only for now, so they are not clickable.
              // Add a slug (and a page in ViaggiStudioDetailPage) when photos and text arrive.
              { title: 'Cammino di Dante 2027', upcoming: true },
              { title: 'Roma 2027', upcoming: true },
              { title: 'Napoli 2027', upcoming: true },
              { title: 'Sicilia 2025', slug: 'sicilia-2025' },
              { title: 'Dublino 2025', slug: 'dublino-2025' },
              { title: 'Cammino di Dante 2025', slug: 'cammino-dante-2025' },
              { title: 'Assisi 2023', slug: 'assisi-2023' },
              { title: 'La IV classico a Teatro', slug: 'la-iv-classico-a-teatro' },
              { title: 'Viaggio Studio', slug: 'viaggio-studio' }
            ].map((trip, index) => {
              const Wrapper = trip.upcoming ? 'div' : Link
              const wrapperProps = trip.upcoming ? {} : { to: `/viaggi-studio-classico/${trip.slug}` }
              return (
              <Wrapper
                key={index}
                {...wrapperProps}
                style={{ textDecoration: 'none' }}
              >
                <div
                  style={{
                    backgroundColor: '#001839',
                    borderRadius: '12px',
                    padding: '40px 20px',
                    minHeight: '440px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: trip.upcoming ? 'default' : 'pointer',
                    transition: 'transform 0.2s',
                    color: 'white',
                    height: '100%',
                    backgroundImage: trip.upcoming ? 'none' : `url("/${encodeURIComponent(trip.title)}.png")`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
                  <div style={{ height: '80px', marginBottom: '20px' }}></div>
                  <div>
                    {trip.upcoming && (
                      <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', color: '#34b8fe', margin: '0 0 8px 0' }}>
                        In programma
                      </p>
                    )}
                    <h3 style={{ fontSize: '22px', fontWeight: 900, margin: 0, color: 'white' }}>
                      {trip.title}
                    </h3>
                  </div>
                </div>
              </Wrapper>
              )
            })}
          </div>
        </div>
      </div>

      <VideoTour />
      <Footer />
      <ScrollTop />
    </>
  )
}
