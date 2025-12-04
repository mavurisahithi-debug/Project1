/*import React ,{useEffect} from "react"

import { Row, Col, Card, CardBody, CardTitle } from "reactstrap"

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

import {
  Sparklines,
  SparklinesLine,
  SparklinesBars,
  SparklinesSpots,
  SparklinesReferenceLine,
  SparklinesCurve,
} from "react-sparklines"

const SparklineChart = (props) => {
  document.title = "Sparkline Charts | Lexa - Responsive Bootstrap 5 Admin Dashboard";


  const breadcrumbItems = [
    { title: "Lexa", link: "#" },
    { title: "Charts", link: "#" },
    { title: "Sparkline Chart", link: "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Sparkline Chart', breadcrumbItems)
  })

  return (
    <React.Fragment>
      
         <Row>
            <Col sm={4}>
              <Card>
                <CardBody>
                  <CardTitle className="mb-4">Spots Chart</CardTitle>
                  <Sparklines
                    height={100}
                    data={[5, 10, 5, 20, 18, 17, 29, 10, 18]}
                    margin={6}
                  >
                    <SparklinesLine
                      style={{
                        strokeWidth: 1,
                        stroke: "#336aff",
                        fill: "none",
                      }}
                    />
                    <SparklinesSpots
                      size={4}
                      style={{
                        stroke: "#336aff",
                        strokeWidth: 1,
                        fill: "white",
                      }}
                    />
                  </Sparklines>
                </CardBody>
              </Card>
            </Col>
            <Col sm={4}>
              <Card>
                <CardBody>
                  <CardTitle className="mb-4">Bar Chart</CardTitle>
                  <div className="text-center">
                    <Sparklines
                      height={100}
                      data={[5, 6, 2, 8, 9, 4, 7, 10, 11, 12, 10, 4, 7, 10]}
                    >
                      <SparklinesBars
                        style={{ fill: "#02a499" }}
                        barWidth={5}
                      />
                    </Sparklines>
                  </div>
                </CardBody>
              </Card>
            </Col>
            <Col sm={4}>
              <Card>
                <CardBody className="analytics-info">
                  <CardTitle className="mb-4">Line Chart</CardTitle>
                  <Sparklines
                    height={100}
                    data={[0, 23, 43, 35, 44, 45, 56, 37, 40, 45, 56, 7, 10]}
                  >
                    <SparklinesLine
                      color="#3c4ccf"
                      lineWidth={1}
                      style={{ fill: "transparent" }}
                    />
                  </Sparklines>
                </CardBody>
              </Card>
            </Col>
          </Row>
          <Row>
            <Col sm={4}>
              <Card>
                <CardBody>
                  <CardTitle className="mb-4">Composite Bar Chart</CardTitle>
                  <Sparklines
                    height={100}
                    data={[5, 6, 2, 9, 4, 7, 10, 12, 4, 7, 10]}
                  >
                    <SparklinesCurve
                      style={{
                        strokeWidth: 0.8,
                        stroke: "#02a499",
                        fill: "transparent",
                      }}
                    />
                    <SparklinesBars style={{ fill: "#3c4ccf" }} barWidth={8} />
                  </Sparklines>
                </CardBody>
              </Card>
            </Col>
            <Col sm={4}>
              <Card>
                <CardBody>
                  <CardTitle className="mb-4">Reference Line Chart</CardTitle>
                  <Sparklines
                    height={100}
                    data={[
                      5,
                      10,
                      5,
                      20,
                      18,
                      17,
                      29,
                      10,
                      18,
                      15,
                      20,
                      18,
                      17,
                      29,
                      10,
                      18,
                    ]}
                  >
                    <SparklinesBars
                      style={{ fill: "#02a499", fillOpacity: ".5" }}
                    />
                    <SparklinesReferenceLine />
                  </Sparklines>
                </CardBody>
              </Card>
            </Col>
            <Col sm={4}>
              <Card className="bg-success mb-4">
                <CardBody>
                  <CardTitle className="mb-4">Real World Chart</CardTitle>
                  <Sparklines
                    height={80}
                    data={[
                      4,
                      6,
                      7,
                      7,
                      4,
                      3,
                      2,
                      1,
                      4,
                      4,
                      5,
                      6,
                      3,
                      4,
                      5,
                      8,
                      7,
                      6,
                      9,
                      3,
                      2,
                      4,
                      1,
                      5,
                      6,
                      4,
                      3,
                      7,
                    ]}
                    width={200}
                  >
                    <SparklinesLine
                      style={{ stroke: "#fff", fill: "transparent" }}
                    />
                    <SparklinesSpots />
                  </Sparklines>
                </CardBody>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col sm={4}>
              <Card>
                <CardBody>
                  <CardTitle className="mb-4">Normal Band</CardTitle>
                  <Sparklines
                    height={100}
                    data={[5, 10, 5, 20, 18, 17, 29, 10, 18]}
                  >
                    <SparklinesLine
                      style={{
                        strokeWidth: 0.8,
                        stroke: "#6d60b0",
                        fill: "transparent",
                      }}
                    />
                    <SparklinesReferenceLine type="mean" />
                  </Sparklines>
                </CardBody>
              </Card>
            </Col>
          </Row>
       
    </React.Fragment>
  )
}

export default connect(null, { setBreadcrumbItems })(SparklineChart);*/




import React ,{useEffect} from 'react';
import simg from "../Dashboard/simg.png";
import Grid1 from "../Dashboard/grid1.png";
import Grid2 from "../Dashboard/grid2.png";
import Grid3 from "../Dashboard/grid3.png";
import Grid4 from "../Dashboard/grid4.png";
import Grid5 from "../Dashboard/grid5.png";
import Grid6 from "../Dashboard/grid6.png";
import Grid7 from "../Dashboard/grid7.png";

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
<Col md="8"style={{marginLeft:"40px"}}>
          <h1 style={{ fontSize: "50px" }}><br/><br/>Grid System <button className="btn btn-light" style={{ border: "solid 1px black",marginLeft:"370px" }}>view in GitHub</button><br />        </h1>
          <p style={{ fontSize: "20px", color: "gray" }}>Use our powerful mobile-first flexbox grid to build layouts of all shapes and sizes thanks to a twelve column system, six default responsive tiers, Sass variables and mixins, and dozens of predefined classes.</p>
        </Col>
        <Col md="1"></Col>
        <Col md="2" style={{ marginLeft: "59%", position: "fixed" }}>
         <div><h4 style={{borderBottom:"1px solid black",width:"130px"}}><br/><br/><br/><br/><br/>On this page</h4>
         Example<br/>
        how it works<br/>
        Grid options<br/> 
       Auto-Layout columns <br/>
         equal-Width<br/>
       setting one column width<br/>
        variable width content<br/>
        responsive classes<br/>
        All breakpoints<br/>
        Stacked to horizontal<br/>
        Mix and match<br/>
        Row columns<br/>
        Nesting <br/>
        Sass<br/>
        variables<br/>
        Mixins<br/>
        Example usage<br/>
        Customizing the grid<br/>
        Columns and gutters<br/>
        grid tiers</div>
        </Col>
        <Col md="3" style={{marginLeft:"40px"}}>
          <div><img src={simg} style={{ height: "30%", width: "33%" }} /></div></Col>
        <Col md="3" style={{marginLeft:"40px"}}><div style={{ width: "300px", position: "absolute", right: "200px" }}><u style={{ textDecoration: "none",fontSize:"12px" }}>Build your website for just $3.88/mth.<br />More value and performance with<br /> Namecheap.<br /><br />ads via Carbon.</u></div>
        </Col>
      <h1 style={{marginLeft:"40px"}}><br/>Example</h1>
        <Col md="8" style={{marginLeft:"40px"}}>
        <p style={{fontSize:"15px"}}>Bootstrap’s grid system uses a series of containers, rows, and columns to layout and align content. It’s built with flexbox and is fully responsive. Below is an example and an in-depth explanation for how the grid system comes together.</p>
          <div><img src={Grid1} style={{width:"100%",height:"20%"}} /></div> </Col>
          <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px", marginLeft:"40px"}}>
          <pre style={{ color: "black", fontSize: "15px" }}><br />
          <p>
          &lt;<span style={{color:"green"}}>div</span> <span style={{color:"blue"}}>class</span>=" <span style={{color:"red"}}>container</span>"&gt;<br/>
          &lt;<span style={{color:"green"}}>div</span> <span style={{color:"blue"}}>class</span>="<span style={{color:"red"}}>row</span>"&gt;<br/>
          &lt;<span style={{color:"green"}}>div</span>  <span style={{color:"blue"}}>class</span>="<span style={{color:"red"}}>col</span>"&gt;<br/>
      Column<br/>
      &lt;/<span style={{color:"green"}}>div</span>&gt;<br/>
      &lt;<span style={{color:"green"}}>div</span>  <span style={{color:"blue"}}>class</span>="<span style={{color:"red"}}>col</span>"&gt;<br/>
      Column<br/>
      &lt;/<span style={{color:"green"}}>div</span>&gt;<br/>
      &lt;div  <span style={{color:"blue"}}>class</span>="<span style={{color:"red"}}>col</span>"&gt;<br/>
      Column<br/>
      &lt;/<span style={{color:"green"}}>div</span>&gt;<br/>
      &lt;/<span style={{color:"green"}}>div</span>&gt;<br/>
      &lt;/<span style={{color:"green"}}>div</span>&gt;<br/>
          </p>
          </pre>
          </Col>
          </div>
          <Col md="8" style={{marginLeft:"40px"}}>
  <p style={{fontSize:"15px"}}>The above example creates three equal-width columns across all devices and viewports using our predefined grid classes. Those columns are centered in the page with the parent .container.</p>
  
  <h1><br/>How it works</h1>
  <p style={{fontSize:"15px"}}>Breaking it down, here’s how the grid system comes together:</p>
  <b style={{fontSize:"33px"}}>.</b><b style={{fontSize:"15px"}}>Our grid supports </b><a style={{fontSize:"15px"}}>six responsive breakpoints. Breakpoints are based on min-width media queries, meaning they affect that breakpoint and all those above it (e.g., .col-sm-4 applies to sm, md, lg, xl, and xxl). This means you can control container and column sizing and behavior by each breakpoint.</a><br/>
  <b style={{fontSize:"33px"}}>.</b><b style={{fontSize:"15px"}}>Containers center and horizontally pad your content.</b><a style={{fontSize:"15px"}}> Use .container for a responsive pixel width, .container-fluid for width: 100% across all viewports and devices, or a responsive container (e.g., .container-md) for a combination of fluid and pixel widths.</a><br/>
  <b style={{fontSize:"33px"}}>.</b><b style={{fontSize:"15px"}}>Rows are wrappers for columns.</b><a style={{fontSize:"15px"}}> Each column has horizontal padding (called a gutter) for controlling the space between them. This padding is then counteracted on the rows with negative margins to ensure the content in your columns is visually aligned down the left side. Rows also support modifier classes to uniformly apply column sizing and gutter classes to change the spacing of your content.</a><br/>
  <b style={{fontSize:"33px"}}>.</b><b style={{fontSize:"15px"}}>Columns are incredibly flexible.</b><a style={{fontSize:"15px"}}> There are 12 template columns available per row, allowing you to create different combinations of elements that span any number of columns. Column classes indicate the number of template columns to span (e.g., col-4 spans four). widths are set in percentages so you always have the same relative sizing.</a><br/>
  <b style={{fontSize:"33px"}}>.</b><b style={{fontSize:"15px"}}>Gutters are also responsive and customizable.</b><a style={{fontSize:"15px"}}> Gutter classes are available across all breakpoints, with all the same sizes as our margin and padding spacing. Change horizontal gutters with .gx-* classes, vertical gutters with .gy-*, or all gutters with .g-* classes. .g-0 is also available to remove gutters.</a><br/>
  <b style={{fontSize:"33px"}}>.</b><b style={{fontSize:"15px"}}>Sass variables, maps, and mixins power the grid.</b><a style={{fontSize:"15px"}}> If you don’t want to use the predefined grid classes in Bootstrap, you can use our grid’s source Sass to create your own with more semantic markup. We also include some CSS custom properties to consume these Sass variables for even greater flexibility for you.</a><br/>
<p style={{fontSize:"15px"}}><br/>Be aware of the limitations and bugs around flexbox, like the inability to use some HTML elements as flex containers.</p>
<h1><br/>Grid options</h1>
<p style={{fontSize:"15px"}}>Bootstrap’s grid system can adapt across all six default breakpoints, and any breakpoints you customize. The six default grid tiers are as follow:</p>
<b style={{fontSize:"33px"}}>.</b><a style={{fontSize:"15px"}}>Extra small (xs)</a><br/>
<b style={{fontSize:"33px"}}>.</b><a style={{fontSize:"15px"}}>Small (sm)</a><br/>
<b style={{fontSize:"33px"}}>.</b><a style={{fontSize:"15px"}}>Medium (md)</a><br/>
<b style={{fontSize:"33px"}}>.</b><a style={{fontSize:"15px"}}>Large (lg)</a><br/>
<b style={{fontSize:"33px"}}>.</b><a style={{fontSize:"15px"}}>Extra large (xl)</a><br/>
<b style={{fontSize:"33px"}}>.</b><a style={{fontSize:"15px"}}>Extra extra large (xxl)</a><br/>
<p style={{fontSize:"15px"}}><br/>As noted above, each of these breakpoints have their own container, unique class prefix, and modifiers. Here’s how the grid changes across these breakpoints:</p>
<div><img src={Grid2} style={{width:"100%",height:"20%"}} /></div> 
<h1><br/>Auto-layout columns</h1>
<p style={{fontSize:"15px"}}>Utilize breakpoint-specific column classes for easy column sizing without an explicit numbered class like .col-sm-6.</p>
<h1>Equal-width</h1>
<p style={{fontSize:"15px"}}>For example, here are two grid layouts that apply to every device and viewport, from xs to xxl. Add any number of unit-less classes for each breakpoint you need and every column will be the same width.</p>
<div><img src={Grid3} style={{width:"100%"}} /></div> 
<h1><br/>Setting one column width</h1>
<p style={{fontSize:"15px"}}>Auto-layout for flexbox grid columns also means you can set the width of one column and have the sibling columns automatically resize around it. You may use predefined grid classes (as shown below), grid mixins, or inline widths. Note that the other columns will resize no matter the width of the center column.</p>
<div><img src={Grid4} style={{width:"100%"}} /></div> 
<h1><br/>Variable width content</h1>
<p  style={{fontSize:"15px"}}>Use col-&#123;breakpoint&#125;-auto classes to size columns based on the natural width of their content.</p>
<div><img src={Grid5} style={{width:"100%"}} /></div> 
<h3><br/>Columns and gutters</h3>
<p  style={{fontSize:"15px"}}>The number of grid columns can be modified via Sass variables. $grid-columns is used to generate the widths (in percent) of each individual column while $grid-gutter-width sets the width for the column gutters.</p>
<div><img src={Grid6} style={{width:"100%"}} /></div> 
<h1> <br/>Grid tiers</h1>
<p style={{fontSize:"15px"}}>Moving beyond the columns themselves, you may also customize the number of grid tiers. If you wanted just four grid tiers, you’d update the $grid-breakpoints and $container-max-widths to something like this:</p>
<div><img src={Grid7} style={{width:"100%"}} /></div> 
<p style={{fontSize:"15px"}}>When making any changes to the Sass variables or maps, you’ll need to save your changes and recompile. Doing so will output a brand new set of predefined grid classes for column widths, offsets, and ordering. Responsive visibility utilities will also be updated to use the custom breakpoints. Make sure to set grid values in px (not rem, em, or %).</p>
</Col>
            </Row>
        </React.Fragment>
    )
}
export default connect(null)(ChartsAppex);