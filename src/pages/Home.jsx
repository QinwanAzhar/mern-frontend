import { Analytics } from "../components/Analytics"

export const Home=()=>{
    return<>
    <main>
        <section className="section-hero">
            <div className="container grid grid-two-cols">
                <div className="hero-content">
                    <p>We are best</p>
                    <h1>Welcome</h1>
                    <p>are you ready blah blah blah blahblhah dsajkdsajksnjk dsjakndkjasnas ds aksadkjsda k ndksa sda
                        ahblhah dsajkdsajksnjk dsjakndkjasnas ds aksadkjsda k ndksa sda
                        ahblhah dsajkdsajksnjk dsjakndkjasnas ds aksadkjsda k ndksa sda
                    </p>
                    <div className="btn btn-group">
                        <a href="/contact"><button className="btn">connect</button></a>
                        <a href="/service"><button className="btn secondary-btn">learn more</button></a>
                        
                    </div>
                </div>
                <div className="hero-image">
                    <img src="/images/home.png" alt="home image" width="500" height="500"/>
                </div>
            </div>
        </section>
    </main>
    <Analytics/>
    <section className="section-hero">
        <div className="container grid grid-two-cols">
          {/* hero images  */}
          <div className="hero-image">
            <img
              src="/images/design.png"
              alt="coding together"
              width="400"
              height="500"
            />
          </div>

          <div className="hero-content">
            <p>We are here to help you</p>
            <h1>Get Started Today</h1>
            <p>
              Ready to take the first step towards a more efficient and secure
              IT infrastructure? Contact us today for a free consultation and
              lets discuss how Thapa Technical can help your business thrive in
              the digital age.
            </p>
            <div className="btn btn-group">
              <a href="/contact">
                <button className="btn">connect now</button>
              </a>
              <a href="/services">
                <button className="btn secondary-btn">learn more</button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
}