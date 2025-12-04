import React ,{useEffect} from 'react';
import simg from "../Dashboard/simg.png";
import {
    Col,
    Row,
} from "reactstrap";
import { connect } from "react-redux";
//Import Action to copy breadcrumb items from local state to redux state
//import { setBreadcrumbItems } from "../../store/actions";
// import apexChart
//import LineApexChart from "../AllCharts/apex/chartapex";
//import BarApexChart from "../AllCharts/apex/barchart";
//import AreaChart from "../AllCharts/apex/areachart";
//import DonutChart from "../AllCharts/apex/dountchart";
//import StackedBarChart from "../AllCharts/apex/stackedbarchart";

const ChartsAppex = (props) => {
    document.title = "Apex Charts | Lexa - Responsive Bootstrap 5 Admin Dashboard";

    /*const breadcrumbItems = [
        { title: "Lexa", link: "#" },
        { title: "Charts", link: "#" },
        { title: "Apex Charts", link: "#" },
    ]

    useEffect(() => {
        props.setBreadcrumbItems('Apex Charts', breadcrumbItems)
    })
*/
    return (
        <React.Fragment>

           <Row style={{ paddingBottom: "8%", backgroundColor: "white" }}>
                {/*<Col lg="6">
                    <Card>
                        <CardBody>

                            <h4 className="card-title mb-4">Line Chart</h4>

                            <Row className="text-center mt-4">
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">25610</h5>
                                    <p className="text-muted">Activated</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">56210</h5>
                                    <p className="text-muted">Pending</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">12485</h5>
                                    <p className="text-muted">Deactivated</p>
                                </Col>
                            </Row>

                            <div dir="ltr">
                                <LineApexChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>

                <Col lg="6">
                    <Card>
                        <CardBody>

                            <h4 className="card-title mb-4">Bar Chart</h4>


                            <Row className="text-center mt-4">
                                <Col sm="6">
                                    <h5 className="mb-0 font-size-20">6,95,412</h5>
                                    <p className="text-muted">Activated</p>
                                </Col>
                                <Col sm="6">
                                    <h5 className="mb-0 font-size-20">1,63,542</h5>
                                    <p className="text-muted">Pending</p>
                                </Col>
                            </Row>

                            <div dir="ltr">
                                <BarApexChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>
            </Row>


            <Row>
                <Col lg="6">
                    <Card>
                        <CardBody>

                            <h4 className="card-title mb-4">Area Chart</h4>

                            <Row className="text-center mt-4">
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </Col>
                            </Row>

                            <div dir="ltr">
                                <AreaChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>

                <Col lg="6">
                    <Card>
                        <CardBody>

                            <h4 className="card-title mb-4">Donut Chart</h4>

                            <Row className="text-center mt-4">
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">3201</h5>
                                    <p className="text-muted">Activated</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">85120</h5>
                                    <p className="text-muted">Pending</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">65214</h5>
                                    <p className="text-muted">Deactivated</p>
                                </Col>
                            </Row>

                            <div dir="ltr">
                                <DonutChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>
            </Row>


            <Row>
                <Col xs="12">
                    <Card>
                        <CardBody>

                            <h4 className="card-title mb-4">Stacked bar Chart</h4>

                            <Row className="text-center mt-4">
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </Col>
                                <Col sm="4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </Col>
                            </Row>

                            <div dir="ltr">
                                <StackedBarChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>*/}


<Col md="8"style={{marginLeft:"40px"}}>
          <h1 style={{ fontSize: "50px" }}><br/><br/>Breakpoints <button className="btn btn-light" style={{ border: "solid 1px black",marginLeft:"370px" }}>view in GitHub</button><br />        </h1>
          <p style={{ fontSize: "20px", color: "gray" }}>Breakpoints are customizable widths that determine how your responsive layout behaves across device or viewport sizes in Bootstrap.</p>
        </Col>
        <Col md="2"></Col>
        <Col md="2" style={{ marginLeft: "59%", position: "fixed" }} className="topics">
          <h4 style={{borderBottom:"1px solid black",width:"130px"}}><br/><br/><br/><br/><br/>On this page</h4>
          Core concepts<br/>
        Available breakpoints<br/>
        Media Queries<br/>
         Min-width<br/>
          Max-width<br/>
       single breakpoints<br/>
        between breakpoints <br/>
        </Col>
        <Col md="3"style={{marginLeft:"40px"}}>
          <div><img src={simg} style={{ height: "30%", width: "33%" }} /></div></Col>
        <Col md="3"style={{marginLeft:"40px"}}><div style={{ width: "300px", position: "absolute", right: "200px" }}><u style={{ textDecoration: "none",fontSize:"12px" }}>Design and Developemnt<br />tips in your inbox.Every<br />Weakday<br/>ads via Carbon</u></div>
        </Col>
        <h1 style={{marginLeft:"40px"}}><br/>Core Concepts</h1>
        <Col md="8"style={{marginLeft:"40px"}}>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"30px"}}>.</b><b>&nbsp;&nbsp;Breakpoints are the building blocks of responsive design.</b> Use them to control when your layout can be adapted at a particular viewport or device size.</p>
            <p style={{fontSize:"15px"}}><b style={{fontSize:"30px"}}>.</b><b>&nbsp;&nbsp;Use media queries to architect your CSS by breakpoint.</b> Media queries are a feature of CSS that allow you to conditionally apply styles based on a set of browser and operating system parameters. We most commonly use <span style={{color:"red"}}>min-width </span> in our media queries.</p>
            <p style={{fontSize:"15px"}}><b style={{fontSize:"30px"}}>.</b><b>&nbsp;&nbsp;Mobile first, responsive design is the goal.</b> Bootstrap’s CSS aims to apply the bare minimum of styles to make a layout work at the smallest breakpoint, and then layers on styles to adjust that design for larger devices. This optimizes your CSS, improves rendering time, and provides a great experience for your visitors.</p>
            <h1><br/>Available breakpoints</h1>
            <p style={{fontSize:"15px"}}>Bootstrap includes six default breakpoints, sometimes referred to as grid tiers, for building responsively. These breakpoints can be customized if you’re using our source Sass files.</p>
           <div style={{borderBottom:"solid 2px black"}}>
            <b>breakpoints</b>
            <b style={{marginLeft:"230px"}}>infix</b>
            <b style={{marginLeft:"230px"}}>dimensions</b>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a>X-Small</a>
            <a style={{marginLeft:"250px"}}>None</a>
            <a style={{marginLeft:"250px"}}>&lt;576px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a>Small</a>
            <a style={{marginLeft:"280px"}}><span style={{color:"red"}}>sm</span></a>
            <a style={{marginLeft:"250px"}}>≥576px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a>Medium</a>
            <a style={{marginLeft:"260px"}}><span style={{color:"red"}}>md</span></a>
            <a style={{marginLeft:"250px"}}>≥768px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a>Large</a>
            <a style={{marginLeft:"280px"}}><span style={{color:"red"}}>lg</span></a>
            <a style={{marginLeft:"260px"}}>≥992px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a>ExtraLarge</a>
            <a style={{marginLeft:"250px"}}><span style={{color:"red"}}>xl</span></a>
            <a style={{marginLeft:"255px"}}>≥1200px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a>Extra extra Large</a>
            <a style={{marginLeft:"200px"}}><span style={{color:"red"}}>xxl</span></a>
            <a style={{marginLeft:"260px"}}>≥1400px</a>
           </div> 
           <p style={{fontSize:"15px"}}><br/>Each breakpoint was chosen to comfortably hold containers whose widths are multiples of 12. Breakpoints are also representative of a subset of common device sizes and viewport dimensions—they don’t specifically target every use case or device. Instead, the ranges provide a strong and consistent foundation to build on for nearly any device.</p>
           <p style={{fontSize:"15px"}}>These breakpoints are customizable via Sass—you’ll find them in a Sass map in our _variables.scss stylesheet.</p>
            <h1><br/>Media queries</h1>
            <p style={{fontSize:"15px"}}>Since Bootstrap is developed to be mobile first, we use a handful of media queries to create sensible breakpoints for our layouts and interfaces. These breakpoints are mostly based on minimum viewport widths and allow us to scale up elements as the viewport changes.</p>
            <h1>Min-width</h1>
            <p style={{fontSize:"15px"}}>Bootstrap primarily uses the following media query ranges—or breakpoints—in our source Sass files for our layout, grid system, and components.</p>
            <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
         <br/><p>// Source mixins<br/>
// No media query necessary for xs breakpoint as it's effectively `@media (min-width: 0) &#123; ... &#125;`</p>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(sm) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(md) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(lg) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(xl) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(xxl) &#123; ... &#125;<br/>
          </pre>
          <p style={{fontSize:"15px"}}>// Usage<br/><br/>
// Example: Hide starting at `min-width: 0`, and then show at the `sm` breakpoint</p>
<span style={{color:"green"}}>.custom-class</span> &#123;<br/><span style={{color:"blue"}}>display:</span><span style={{color:"green"}}>none;</span><br/>&#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(sm) &#123; <br/>
<span style={{color:"green"}}>.custom-class</span> &#123;<br/><span style={{color:"blue"}}>display:</span><span style={{color:"green"}}>none;</span><br/>&#125;<br/>
 &#125;<br/></div><br/>
 <p style={{fontSize:"15px"}}>These Sass mixins translate in our compiled CSS using the values declared in our Sass variables. For example:</p>
 <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
 <pre style={{ color: "black", fontSize: "15px" }}><br /><br/>
 <p style={{fontSize:"15px",color:"gray"}}>// X-Small devices (portrait phones, less than 576px)<br/>
 // No media query for `xs` since this is the default in Bootstrap</p><br/>
 <a style={{fontSize:"15px",color:"gray"}}>// Small devices (landscape phones, 576px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>576</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// Medium devices (tablets, 768px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>768</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// Large devices (desktops, 992px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>992</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// X-Large devices (large desktops, 1200px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>1200</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// XX-Large devices (larger desktops, 1400px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>1400</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
          </pre></div>
          <h1><br/>Max width</h1>
          <p style={{fontSize:"15px"}}>We occasionally use media queries that go in the other direction (the given screen size or smaller):</p>
             <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
         <br/><p>
// No media query necessary for xs breakpoint as it's effectively `@media (max-width: 0) &#123; ... &#125;`</p>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(sm) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(md) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(lg) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(xl) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(xxl) &#123; ... &#125;<br/>
          </pre>
          <p style={{fontSize:"15px"}}><br/><br/>
// Example: Style from medium breakpoint and down</p>
<span style={{color:"green"}}>.custom-class</span> &#123;<br/><span style={{color:"blue"}}>display:</span><span style={{color:"green"}}>none;</span><br/>&#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"red"}}>media-breakpoint-up</span>(md) &#123; <br/>
<span style={{color:"green"}}>.custom-class</span> &#123;<br/><span style={{color:"blue"}}>display:</span><span style={{color:"green"}}>none;</span><br/>&#125;<br/>
 &#125;<br/></div><br/>
 <p style={{fontSize:"15px"}}>These mixins take those declared breakpoints, subtract .02px from them, and use them as our max-width values. For example:</p>
 <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
 <pre style={{ color: "black", fontSize: "15px" }}><br /><br/>
 <p style={{fontSize:"15px",color:"gray"}}>// X-Small devices (portrait phones, less than 576px)<br/>
 <span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>575,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/>
</p>
 <a style={{fontSize:"15px",color:"gray"}}>// Small devices (landscape phones, 768px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>767,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// Medium devices (tablets, 992px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>991,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// Large devices (desktops, 1200px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>1199,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
<a style={{fontSize:"15px",color:"gray"}}>// X-Large devices (large desktops, 1400px and up)</a><br/>
<span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>1399,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
          <p style={{color:"gray",fontSize:"15px"}}>// XX-Large devices (larger desktops)<br/>
          // No media query since the xxl breakpoint has no upper bound on its width</p><br/>
          </pre></div>
          <h1><br/>Single breakpoints</h1>
          <p style={{fontSize:"15px"}}>There are also media queries and mixins for targeting a single segment of screen sizes using the minimum and maximum breakpoint widths.</p>
          <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
         <br/><p>
// No media query necessary for xs breakpoint as it's effectively `@media (max-width: 0) &#123; ... &#125;`</p>
<span style={{color:"green"}}>@include </span><span style={{color:"blue"}}>media-breakpoint-only</span>(sm) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"blue"}}>media-breakpoint-only</span>(md) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"blue"}}>media-breakpoint-only</span>(lg) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"blue"}}>media-breakpoint-only</span>(xl) &#123; ... &#125;<br/>
<span style={{color:"green"}}>@include </span><span style={{color:"blue"}}>media-breakpoint-only</span>(xxl) &#123; ... &#125;<br/>
          </pre></div>
          <p>For example the will <span style={{color:"red"}}> @include media-breakpoint-only(md) &#123;... &#125;</span>result in :</p>
          <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
          <span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>768</span><span style={{color:"red"}}>px</span>) and (<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>991,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
          </pre>
          </div>
          <h1><br/>Between breakpoints</h1>
          <p style={{fontSize:"15px"}}>Similarly, media queries may span multiple breakpoint widths:</p>
          <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
          <span style={{color:"green"}}>@include </span><span style={{color:"blue"}}>media-breakpoint-only</span>(md, xl) &#123; ... &#125;<br/>
          </pre>
          </div>
          <p style={{fontSize:"15px"}}>Which results in:</p>
          <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
<a style={{fontSize:"15px",color:"gray"}}><br/>// Example<br/>
// Apply styles starting from medium devices and up to extra large devices</a><br/>
          <span style={{color:"green"}}>@media</span>(<span style={{color:"blue"}}>min-width:</span><span style={{color:"red"}}>768</span><span style={{color:"red"}}>px</span>) and (<span style={{color:"blue"}}>max-width:</span><span style={{color:"red"}}>1199,98</span><span style={{color:"red"}}>px</span>)&#123;<span style={{color:"green"}}>...</span>&#125;<br/><br/>
          </pre>
          </div>
            </Col>
            </Row>

        </React.Fragment>
    )
}
export default connect(null)(ChartsAppex);