import Slider from "react-slick";

const settings = {
  dots: false,
  infinite: true,
  speed: 1000,
  autoplay: true,
  arrows: false,
  slidesToShow: 5,
  slidesToScroll: 2,
  responsive: [
    {
      breakpoint: 1400,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
      },
    },
    {
      breakpoint: 575,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
      },
    },
  ],
};
export default function Brand() {
  return (
    <>
      <div className="brand-area">
        <div className="container">
          <div className="brand-inner">
            <Slider {...settings} className="row brand-active">
              <div className="col-12">
                <div className="brand-item">
                  <a
                    href="https://www.nsi.org.uk/company-finder/?at=&type=quick&familyType=&town-postcode=&Lo=&La=&sortby=distance&range=2&search=company&company-name=AFC+Fire&nsi-finder=%2Fcompanies%2F9380aaad-0053-46b7-9336-24f651a97366"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      cursor: "pointer",
                      height: "100%",
                      width: "100%",
                      alignContent: "center",
                      justifyItems: "center",
                    }}
                  >
                    <img
                      src="/assets/img/accreditation/BAFE-transparent.png"
                      alt="BAFE fire safety register"
                    />
                  </a>
                </div>
              </div>
              <div className="col-12">
                <div className="brand-item">
                  <a
                    href="/assets/documents/accreditation/nsi-sp205-afc-fire-and-security.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="NSI SP205 certificate"
                    style={{
                      cursor: "pointer",
                      height: "100%",
                      width: "100%",
                      alignContent: "center",
                      justifyItems: "center",
                    }}
                  >
                    <img
                      src="/assets/img/accreditation/NSI-SILVER-UKAS-transparent.png"
                      alt="NSI Silver UKAS certificate"
                    />
                  </a>
                </div>
              </div>
              <div className="col-12">
                <div className="brand-item">
                  <img
                    src="/assets/img/accreditation/ISO-9001-transparent.png"
                    alt="ISO 9001"
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="brand-item">
                  <img
                    src="/assets/img/accreditation/NAFDI.png"
                    alt="National Association of Fire Door Inspectors"
                  />
                </div>
              </div>
              <div className="col-12">
                <div className="brand-item">
                  <img
                    src="/assets/img/accreditation/IFSM-Logo-Affiliate-Member.png"
                    alt="The Institute of Fire Safety Managers"
                  />
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </div>
    </>
  );
}
