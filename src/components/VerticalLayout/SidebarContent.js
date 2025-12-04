import PropTypes from "prop-types"
import React, { useCallback, useEffect, useRef } from "react"

// //Import Scrollbar
import SimpleBar from "simplebar-react"

// MetisMenu
import MetisMenu from "metismenujs"
import withRouter from "components/Common/withRouter"
import { Link } from "react-router-dom"


//i18n
import { withTranslation } from "react-i18next"

const SidebarContent = props => {
  const ref = useRef();
  const activateParentDropdown = useCallback((item) => {
    item.classList.add("active");
    const parent = item.parentElement;
    const parent2El = parent.childNodes[1];

    if (parent2El && parent2El.id !== "side-menu") {
      parent2El.classList.add("mm-show");
    }

    if (parent) {
      parent.classList.add("mm-active");
      const parent2 = parent.parentElement;

      if (parent2) {
        parent2.classList.add("mm-show"); // ul tag

        const parent3 = parent2.parentElement; // li tag

        if (parent3) {
          parent3.classList.add("mm-active"); // li
          parent3.childNodes[0].classList.add("mm-active"); //a
          const parent4 = parent3.parentElement; // ul
          if (parent4) {
            parent4.classList.add("mm-show"); // ul
            const parent5 = parent4.parentElement;
            if (parent5) {
              parent5.classList.add("mm-show"); // li
              parent5.childNodes[0].classList.add("mm-active"); // a tag
            }
          }
        }
      }
      scrollElement(item);
      return false;
    }
    scrollElement(item);
    return false;
  }, []);

  const removeActivation = (items) => {
    for (var i = 0; i < items.length; ++i) {
      var item = items[i];
      const parent = items[i].parentElement;

      if (item && item.classList.contains("active")) {
        item.classList.remove("active");
      }
      if (parent) {
        const parent2El =
          parent.childNodes && parent.childNodes.lenght && parent.childNodes[1]
            ? parent.childNodes[1]
            : null;
        if (parent2El && parent2El.id !== "side-menu") {
          parent2El.classList.remove("mm-show");
        }

        parent.classList.remove("mm-active");
        const parent2 = parent.parentElement;

        if (parent2) {
          parent2.classList.remove("mm-show");

          const parent3 = parent2.parentElement;
          if (parent3) {
            parent3.classList.remove("mm-active"); // li
            parent3.childNodes[0].classList.remove("mm-active");

            const parent4 = parent3.parentElement; // ul
            if (parent4) {
              parent4.classList.remove("mm-show"); // ul
              const parent5 = parent4.parentElement;
              if (parent5) {
                parent5.classList.remove("mm-show"); // li
                parent5.childNodes[0].classList.remove("mm-active"); // a tag
              }
            }
          }
        }
      }
    }
  };

  const activeMenu = useCallback(() => {
    const pathName = process.env.PUBLIC_URL + props.router.location.pathname;
    let matchingMenuItem = null;
    const ul = document.getElementById("side-menu");
    const items = ul.getElementsByTagName("a");
    removeActivation(items);

    for (let i = 0; i < items.length; ++i) {
      if (pathName === items[i].pathname) {
        matchingMenuItem = items[i];
        break;
      }
    }
    if (matchingMenuItem) {
      activateParentDropdown(matchingMenuItem);
    }
  }, [props.router.location.pathname, activateParentDropdown]);

  useEffect(() => {
    ref.current.recalculate();
  }, []);

  useEffect(() => {
    new MetisMenu("#side-menu");
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    activeMenu();
  }, [activeMenu]);

  function scrollElement(item) {
    if (item) {
      const currentPosition = item.offsetTop;
      if (currentPosition > window.innerHeight) {
        ref.current.getScrollElement().scrollTop = currentPosition - 300;
      }
    }
  }
  return (
    <React.Fragment>
      <SimpleBar style={{ maxHeight: "100%",marginLeft:"60px",width:"150px" }} ref={ref} >
        <div id="sidebar-menu" >
          <ul className="metismenu list-unstyled" id="side-menu" >
            <li>
              <Link to="/#" className="has-arrow waves-effect"><br></br><br/>
               <b  style={{fontSize:'16px',color:'black'}}><br/><br/><span>{props.t("Get Started")}</span></b>
              </Link>
              <ul className="sub-menu" >
                <li>
                  <Link to="/dashboard"><b>{props.t("Introduction")}</b></Link>
                </li>
                <li>
                  <Link to="/#">{props.t("Downloads")} </Link>
                </li>
                <li>
                  <Link to="/#">{props.t("contents")} </Link>
                </li>
                <li>
                  <Link to="/#">{props.t("Browsers & devices")} </Link>
                </li>
                <li>
                  <Link to="/#">{props.t("javascript")} </Link>
                </li> 
                <li>
                  <Link to="/#">{props.t("Build tools")} </Link>
                </li>
                <li>
                  <Link to="/#">{props.t("webpack")} </Link>
                </li>
                <li>
                  <Link to="/#">{props.t("parcel")} </Link>
                </li>
                <li>
                  <Link to="/#">{props.t("Accessibility")} </Link>
                </li>
                 <li>
                  <Link to="/#">{props.t("RFS")} </Link>
                </li>  
                <li>
                  <Link to="/#">{props.t("RTL")} </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <b style={{fontSize:'17px',color:'black'}}><span>{props.t("Customize")}</span></b>
              </Link>
              <ul className="sub-menu" >
                <li>
                  <Link to="/email-inbox">{props.t("Overview")}</Link>
                </li>
                <li>
                  <Link to="/email-read">{props.t("Sass")} </Link>
                </li>
                <li>
                  <Link to="/email-compose">{props.t("Options")} </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/#" className="has-arrow waves-effect">
              <b style={{fontSize:'14px',color:'black'}}><span>{props.t("Components")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/ui-alerts">{props.t("Alerts")}</Link>
                </li>
                <li>
                  <Link to="/ui-buttons">{props.t("Buttons")}</Link>
                </li>
                <li>
                  <Link to="/ui-badge">{props.t("Badge")}</Link>
                </li>
                <li>
                  <Link to="/ui-cards">{props.t("Cards")}</Link>
                </li>
                <li>
                  <Link to="/ui-carousel">{props.t("Carousel")}</Link>
                </li>
                <li>
                  <Link to="/ui-dropdowns">{props.t("Dropdowns")}</Link>
                </li>
                <li>
                  <Link to="/ui-utilities">Utilities</Link>
                </li>
                <li>
                  <Link to="/ui-grid">{props.t("Grid")}</Link>
                </li>
                <li>
                  <Link to="/ui-images">{props.t("Images")}</Link>
                </li>
                <li>
                  <Link to="/ui-lightbox">{props.t("Lightbox")}</Link>
                </li>
                <li>
                  <Link to="/ui-modals">{props.t("Modals")}</Link>
                </li>
                <li>
                  <Link to="/ui-colors">Colors</Link>
                </li>
                <li>
                  <Link to="/ui-offcanvas">Offcanvas</Link>
                </li>
                <li>
                  <Link to="/ui-pagination">{props.t("Pagination")}</Link>
                </li>
                <li>
                  <Link to="/ui-popover-tooltip">{props.t("Popover & Tooltips")}</Link>
                </li>
                <li>
                  <Link to="/ui-rangeslider">{props.t("Range Slider")}</Link>
                </li>
                <li>
                  <Link to="/ui-session-timeout">{props.t("Session Timeout")}</Link>
                </li>
                <li>
                  <Link to="/ui-progressbars">{props.t("Progress Bars")}</Link>
                </li>
                <li>
                  <Link to="/ui-tabs-accordions">{props.t("Tabs & Accordions")}</Link>
                </li>
                <li>
                  <Link to="/ui-typography">{props.t("Typography")}</Link>
                </li>
                <li>
                  <Link to="/ui-video">{props.t("Video")}</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/#" className= "has-arrow waves-effect">
              <b style={{fontSize:'17px',color:'black'}}><span>{props.t("Forms")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/form-elements">{props.t("Form Elements")}</Link>
                </li>
                <li>
                  <Link to="/form-validation">{props.t("Form Validation")}</Link>
                </li>
                <li>
                  <Link to="/form-advanced">{props.t("Form Advanced")}</Link>
                </li>
                <li>
                  <Link to="/form-editors">{props.t("Form Editors")}</Link>
                </li>
                <li>
                  <Link to="/form-uploads">{props.t("Form File Upload")} </Link>
                </li>
                <li>
                  <Link to="/form-xeditable">{props.t("Form Xeditable")}</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <b style={{fontSize:'17px',color:'black'}}> <span>{props.t("Layout")}</span></b>
              </Link>

              <ul className="sub-menu">
                <li>
                  <Link to="/apex-charts">
                    {props.t("Breakpoints")}
                  </Link>
                </li>

                <li>
                  <Link to="/charts-chartjs" className="dropdown-item">
                    {props.t("Containers")}
                  </Link>
                </li>
                <li>
                  <Link to="/sparkline-charts" className="dropdown-item">
                    {props.t("Grid")}
                  </Link>
                </li>
                <li>
                  <Link to="/charts-c3" className="dropdown-item">
                    {props.t("Columns")}
                  </Link>
                </li>
                <li>
                  <Link to="/charts-knob" className="dropdown-item">
                    {props.t(" Gutters")}
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <b style={{fontSize:'17px',color:'black'}}><span>{props.t(" Content")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/tables-basic">{props.t("Reboot")}</Link>
                </li>
                <li>
                  <Link to="/tables-datatable">{props.t(" Typography")}</Link>
                </li>
                <li>
                  <Link to="/tables-responsive">
                    {props.t(" Images")}
                  </Link>
                </li>
                <li>
                  <Link to="/tables-editable">{props.t("Tables")}</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
              <b style={{fontSize:'17px',color:'black'}}><span>{props.t("Helpers")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/icons-materialdesign">
                    {props.t("Clearfix")}
                  </Link>
                </li>
                <li>
                  <Link to="/icons-ion">{props.t("Colored links")}</Link>
                </li>
                <li>
                  <Link to="/icons-fontawesome">{props.t("Font Awesome")}</Link>
                </li>
                <li>
                  <Link to="/icons-themify">{props.t("Position")}</Link>
                </li>
                <li>
                  <Link to="/icons-dripicons">{props.t("Ratio")}</Link>
                </li>
                <li>
                  <Link to="/icons-typicons">{props.t(" Visually hidden")}</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/#" className="has-arrow waves-effect">
              <b style={{fontSize:'17px',color:'black'}}><span>{props.t(" Utilities")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/pages-login">{props.t("API")}</Link>
                </li>
                <li>
                  <Link to="/pages-register">{props.t("Background")}</Link>
                </li>
                <li>
                  <Link to="/page-recoverpw">
                    {props.t(" Borders")}
                  </Link>
                </li>
                <li>
                  <Link to="/auth-lock-screen">{props.t("Colors")}</Link>
                </li>
              </ul>
            </li>

            <li>
              <Link to="/#" className="has-arrow waves-effect">
                <b style={{fontSize:'17px',color:'black'}}><span>{props.t("Extend")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/pages-timeline">{props.t("Approach")}</Link>
                </li>
                <li>
                  <Link to="/pages-invoice">{props.t("Icons")}</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link to="/#" className="has-arrow waves-effect">
              <b style={{fontSize:'17px',color:'black'}}><span>{props.t("About")}</span></b>
              </Link>
              <ul className="sub-menu">
                <li>
                  <Link to="/pages-directory">{props.t("Team")}</Link>
                </li>
                <li>
                  <Link to="/#"> {props.t(" Brand")}
                  </Link>
                  <ul className="sub-menu">
 
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </SimpleBar>
    </React.Fragment>
  )
}

SidebarContent.propTypes = {
  location: PropTypes.object,
  t: PropTypes.any,
}

export default withRouter(withTranslation()(SidebarContent))