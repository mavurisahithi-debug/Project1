import React from "react"
import { Row, Col } from "reactstrap"
import simg from "../Dashboard/simg.png";
const Miniwidget = props => {
  return (
    <React.Fragment>
      <Row style={{ paddingBottom: "8%", backgroundColor: "white" }}>
        {/*{props.reports.map((report, key) => (
          <Col xl={3} sm={6} key={key}>
            <Card className="mini-stat bg-primary">
              <CardBody className="card-body mini-stat-img">
                <div className="mini-stat-icon">
                  <i className={"float-end mdi mdi-" + report.iconClass}></i>
                </div>
                <div className="text-white">
                  <h6 className="text-uppercase mb-3 font-size-16 text-white">{report.title}</h6>
                  <h2 className="mb-4 text-white">{report.total}</h2>
                  <span className={"badge bg-" + report.badgecolor}> {report.average} </span> <span className="ms-2">From previous period</span>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}*/}
        <Col md="10">
          <h1 style={{ fontSize: "50px" ,marginLeft:"40px"}}><br/><br/>Get started with Bootstrap <button className="btn btn-light" style={{ border: "solid 1px black" }}>view in GitHub</button><br />        </h1>
          <p style={{ fontSize: "20px", color: "gray" ,marginLeft:"40px"}}>Bootstrap is a powerful , feature-packed frontend toolkit. Build anything—from<br />prototype to production—in minutes.</p>
        </Col>
        <Col md="2" style={{ marginLeft: "59%", position: "fixed" }} className="topics">
          <h4 style={{borderBottom:"1px solid black",width:"130px"}}><br/><br/><br/><br/><br/><br/>On this page</h4>
          Quick start<br/>
         CDN links<br/>
        Next steps<br/>
         Js components<br/>
          Important Globals<br/>
        HTML5 doctype<br/>
         viewport meta<br/>
         Box sizing<br/>
         Reboot<br/>
         Community
        </Col>
        <Col md="4"  style={{marginLeft:"40px"}}>
      <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}><img src={simg} style={{height:"30%", width:"33%"}} /></div></Col>
      <Col md="3"><div style={{ width:"300px",position:"absolute", right:"260px"}}><u style={{textDecoration:"none"}}><br/>Build your website for just $3.88/mth.<br />More value and performance with<br/> Namecheap.<br/>ads via Carbon.</u></div>
    </Col>
      </Row>
      <Row style={{ backgroundColor: "white" }}>
        <h1  style={{marginLeft:"40px"}}>Quick Start</h1>
        <Col md="8" style={{marginLeft:"40px"}}><p style={{ fontSize: "15px" }}>Get started by including Bootstrap’s production-ready CSS and JavaScript via CDN without the need for any build<br /> steps. See it in practice with this Bootstrap CodePen demo.</p></Col>
        <Col md="8" style={{ fontSize: "15px" ,marginLeft:"40px"}}>1. <b>Create a new <span style={{ color: "red" }}> index.html</span> file in your project root</b>. Include the  tag as well for<br/> <span style={{ color: "red" }}>&lt; meta name="viewport"&gt;</span><span style={{ color: "blue" }}><u>proper responsive behavior</u></span> in mobile devices.<br /></Col><br />
      <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" ,marginLeft:"40px"}}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
            &lt;<span style={{ color: "red" }}>!doctype html</span>&gt;<br />
            &lt;<span style={{ color: "red" }}>html</span> <span style={{ color: "blue" }}>lang="en"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>head</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>meta</span>  <span style={{ color: "blue" }}>charset="utf-8"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>meta</span> <span style={{ color: "blue" }}>name="viewport" content="width=device-width, initial-scale=1"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>title</span>&gt;Bootstrap demo &lt;/<span style={{ color: "red" }}>title</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span style={{ color: "red" }}>head</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>body</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>h1</span>&gt;Hello, world! &lt;/<span style={{ color: "red" }}>h1</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span style={{ color: "red" }}>body</span>&gt;<br />
            &lt;/<span style={{ color: "red" }}>html</span>&gt;<br />
          </pre>
        </Col></div>
        <Col md="8" style={{marginLeft:"40px"}}>
        <p style={{ fontSize: "15px" }}>2. <b>Include Bootstrap’s CSS and JS.</b> Place the <span style={{color:"red"}}>&lt;link&gt;</span> tag in the <span style={{color:"red"}}>&lt;head&gt;</span> for our CSS, and the <span style={{color:"red"}}>&lt;script&gt;</span> tag for our JavaScript bundle (including Popper for positioning dropdowns, poppers, and tooltips) before the closing <span style={{color:"red"}}>&lt;/body&gt;</span>. Learn more about our <span style={{color:"blue"}}><u>CDN links.</u></span></p>
        </Col>
        <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px",marginLeft:"40px"}}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
            &lt;<span style={{ color: "red" }}>!doctype html</span>&gt;<br />
            &lt;<span style={{ color: "red" }}>html</span> <span style={{ color: "blue" }}>lang="en"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>head</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>meta</span>  <span style={{ color: "blue" }}>charset="utf-8"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>meta</span> <span style={{ color: "blue" }}>name="viewport" content="width=device-width, initial-scale=1"</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>title</span>&gt;Bootstrap demo &lt;/<span style={{ color: "red" }}>title</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>link</span> <span style={{ color: "blue" }}>href="<u>https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"</u> rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous"</span>&gt;
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span style={{ color: "red" }}>head</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>body</span>&gt;<br />
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>h1</span>&gt;Hello, world! &lt;/<span style={{ color: "red" }}>h1</span>&gt;<br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: "red" }}>script</span> <span style={{ color: "blue" }}>src="<u>https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js</u>" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"&gt;&lt;/script&gt;</span><br/>
            &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span style={{ color: "red" }}>body</span>&gt;<br />
            &lt;/<span style={{ color: "red" }}>html</span>&gt;<br />
            <p style={{overflowX:"auto",width:"100%",whiteSpace:"nowrap" }}></p>
          </pre>
        </Col></div>
        <Col md='8' style={{fontSize:"15px",marginLeft:"40px"}}><br/><br/>3. <b>Hello, world!</b> Open the page in your browser of choice to see your Bootstrapped page. Now you can start building with Bootstrap by creating your own<span style={{ color: "blue" }}><u>layout</u></span>, adding dozens of <span style={{ color: "blue" }}><u>components</u></span>, and utilizing <span style={{ color: "blue" }}><u>our official examples.</u></span><br/>
        <h1  style={{marginLeft:"40px"}}><br/><br/>CDN Links</h1>
<p style={{fontSize:"15px"}}>As reference, here are our primary CDN links.</p>
<b style={{borderBottom:"2px solid black",fontSize:"15px",width:"67%"}}><br/>Description  &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;&nbsp;URL</b>
    <p style={{borderBottom:"2px solid whitesmoke", width:"67%",padding:"3px"}}>CSS	&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "red",fontSize:"12px" }}>https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css</span></p>
    <p style={{borderBottom:"2px solid whitesmoke", width:"67%",padding:"3px"}}>JS	&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: "red",fontSize:"12px" }}>https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js</span></p>
      <p style={{fontSize:"15px"}}>You can also use the CDN to fetch any of our <span style={{ color: "blue" }}><u>additional builds listed in the Contents page.</u></span></p></Col>
      <h1  style={{marginLeft:"40px"}}><br/>JS components </h1>
<Col md="8"><p style={{fontSize:"15px",marginLeft:"40px"}}>Curious which components explicitly require our JavaScript and Popper? If you’re at all unsure about the general page structure, keep reading for an example page template.<br/>
<b style={{fontSize:"33px"}}>.</b>Alerts for dismissing
<b style={{fontSize:"33px"}}><br/>.</b>Buttons for toggling states and checkbox/radio functionality
<b style={{fontSize:"33px"}}><br/>.</b>Carousel for all slide behaviors, controls, and indicators
<b style={{fontSize:"33px"}}><br/>.</b>Collapse for toggling visibility of content
<b style={{fontSize:"33px"}}><br/>.</b>Dropdowns for displaying and positioning (also requires Popper)
<b style={{fontSize:"33px"}}><br/>.</b>Modals for displaying, positioning, and scroll behavior
<b style={{fontSize:"33px"}}><br/>.</b>Navbar for extending our Collapse and Offcanvas plugins to implement responsive behaviors
<b style={{fontSize:"33px"}}><br/>.</b>Navs with the Tab plugin for toggling content panes
<b style={{fontSize:"33px"}}><br/>.</b>Offcanvases for displaying, positioning, and scroll behavior
<b style={{fontSize:"33px"}}><br/>.</b>Scrollspy for scroll behavior and navigation updates
<b style={{fontSize:"33px"}}><br/>.</b>Toasts for displaying and dismissing
<b style={{fontSize:"33px"}}><br/>.</b>Tooltips and popovers for displaying and positioning (also requires Popper)
</p>
<h1  style={{marginLeft:"40px"}}><br/>Important globals </h1>
</Col>
<Col md="8" style={{fontSize:"15px",marginLeft:"40px"}}>Bootstrap employs a handful of important global styles and settings, all of which are almost exclusively geared towards the normalization of cross browser styles. Let’s dive in.</Col>
     <h1  style={{marginLeft:"40px"}}><br/>HTML5 doctype </h1>
<Col md="8"><p style={{fontSize:"15px",marginLeft:"40px"}}>Bootstrap requires the use of the HTML5 doctype. Without it, you’ll see some funky and incomplete styling.</p>
<div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" ,marginLeft:"40px"}}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
            &lt;<span style={{ color: "red" }}>!doctype html</span>&gt;<br />
            &lt;<span style={{ color: "red" }}>html</span> <span style={{ color: "blue" }}>lang="en"</span>&gt;<br />
           ...<br/>
            &lt;/<span style={{ color: "red" }}>html</span>&gt;<br />
          </pre></div>
          <h1  style={{marginLeft:"40px"}}><br/>Viewport meta </h1>
          <p style={{fontSize:"15px",marginLeft:"40px"}}>Bootstrap is developed mobile first, a strategy in which we optimize code for mobile devices first and then scale up components as necessary using CSS media queries. To ensure proper rendering and touch zooming for all devices, add the responsive viewport meta tag to your <span style={{color:"red"}}>&lt;head&gt;</span>.</p>
          <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" ,marginLeft:"40px"}}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
            &lt;<span style={{ color: "red" }}>meta</span><span style={{color:"blue"}}> name="viewport" content="width=device-width, initial-scale=1"</span>&gt;<br />
          </pre></div>
          <p style={{fontSize:"15px",marginLeft:"40px"}}>You can see an example of this in action in the <span style={{color:"blue"}}>quick start.</span></p>
<h1  style={{marginLeft:"40px"}}><br/>Box-sizing </h1>
<p style={{fontSize:"15px",marginLeft:"40px"}}>For more straightforward sizing in CSS, we switch the global box-sizing value from content-box to border-box. This ensures padding does not affect the final computed width of an element, but it can cause problems with some third-party software like Google Maps and Google Custom Search Engine.
<br/>On the rare occasion you need to override it, use something like the following:</p>
<div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" ,marginLeft:"40px"}}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
           .<span style={{ color: "green" }}>selector-for-some-widget 
  </span>&#123;<br/><span style={{color:"red"}}>box-sizing: content-box </span>;<br/>&#125;<br />
          </pre></div>
          <p style={{fontSize:"15px",marginLeft:"40px"}}>With the above snippet, nested elements—including generated content via <span style={{color:"red"}}>::before</span> and <span style={{color:"red"}}>::after—will</span> all inherit the specified <span style={{color:"red"}}>box-sizing</span> for that <span style={{color:"red"}}>.selector-for-some-widget.</span>
<br/><br/>Learn more about <span style={{color:"blue"}}><u>box model and sizing at CSS Tricks.</u></span></p>
<h1  style={{marginLeft:"40px"}}><br/>Reboot </h1>
<p style={{fontSize:"15px",marginLeft:"40px"}}>For improved cross-browser rendering, we use <span style={{color:"blue"}}><u>Reboot</u></span> to correct inconsistencies across browsers and devices while providing slightly more opinionated resets to common HTML elements.</p>
<h1  style={{marginLeft:"40px"}}><br/>Community </h1>
<p style={{fontSize:"15px",marginLeft:"40px"}}>Stay up-to-date on the development of Bootstrap and reach out to the community with these helpful resources.</p>
<p  style={{marginLeft:"40px"}}><b style={{fontSize:"33px"}}>.</b>Read and subscribe to <span style={{color:"blue"}}><u>The Official Bootstrap Blog.</u></span>
<b style={{fontSize:"33px"}}><br/>.</b>Ask questions and explore<span style={{color:"blue"}}><u>our GitHub Discussions.</u></span>
<b style={{fontSize:"33px"}}><br/>.</b>Discuss, ask questions, and more on<span style={{color:"blue"}}><u> the community Discord or Bootstrap subreddit.</u></span>
<b style={{fontSize:"33px"}}><br/>.</b>Chat with fellow Bootstrappers in IRC. On the<span style={{color:"red"}}> irc.libera.chat</span>server,in the <span style={{color:"red"}}> #bootstrap channel.</span>
<b style={{fontSize:"33px"}}><br/>.</b>Implementation help may be found at Stack Overflow (tagged<span style={{color:"blue"}}><u>bootstrap-5</u></span>).
<br/><b style={{fontSize:"33px"}}>.</b>Developers should use the keyword bootstrap on packages that modify or add to the functionality of Bootstrap when distributing through <span style={{color:"blue"}}><u>npm</u></span>or similar delivery mechanisms for maximum discoverability.
</p>
<p style={{fontSize:"15px",marginLeft:"40px"}}>You can also follow <span style={{color:"blue"}}><u>@getbootstrap on Twitter</u></span> for the latest gossip and awesome music videos.</p>
</Col>
      </Row>
    </React.Fragment>
  )
}
export default Miniwidget;


