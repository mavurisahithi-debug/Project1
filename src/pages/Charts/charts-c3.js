/*import React, {useEffect} from 'react';
import {
    Col,
    Row,
    Card,
    CardBody
} from "reactstrap";

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

// import C3charts
import BarChart from "../AllCharts/C3charts/barchart";
import StackedArea from "../AllCharts/C3charts/stackedarea";
import RoatedChart from "../AllCharts/C3charts/roatedchart";
import CombineChart from "../AllCharts/C3charts/combinechart";
import DonutChart from "../AllCharts/C3charts/donutchart";
import PieChart from "../AllCharts/C3charts/piechart";

const ChartsC3 = (props) => {
    document.title = "C3 Chart | Lexa - Responsive Bootstrap 5 Admin Dashboard";

    const breadcrumbItems = [
        { title: "Lexa", link: "#" },
        { title: "Charts", link: "#" },
        { title: "C3 Chart", link: "#" },
    ]

    useEffect(() => {
        props.setBreadcrumbItems('C3 Chart', breadcrumbItems)
    })

    return (
        <React.Fragment>

            <Row>
                <Col lg="6">
                    <Card className="m-b-20">
                        <CardBody>

                            <h4 className="card-title mb-4">Bar Chart</h4>

                            <div className="row text-center mt-4">
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted" dir="ltr">Deactivated</p>
                                </div>
                            </div>
                            <div id="chart" dir="ltr">
                                <BarChart />
                            </div>
                        </CardBody>
                    </Card>
                </Col>


                <Col lg="6">
                    <Card className="m-b-20">
                        <CardBody>

                            <h4 className="card-title mb-4">Stacked Area Chart</h4>

                            <div className="row text-center mt-4">
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </div>
                            </div>

                            <div id="chart-stacked" dir="ltr">
                                <StackedArea />
                            </div>

                        </CardBody>
                    </Card>
                </Col>

            </Row>


            <Row>
                <Col lg="6">
                    <Card className="m-b-20">
                        <CardBody>

                            <h4 className="card-title mb-4">Roated Chart</h4>

                            <div className="row text-center mt-4">
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </div>
                            </div>

                            <div id="roated-chart" dir="ltr">
                                <RoatedChart />
                            </div>
                        </CardBody>
                    </Card>
                </Col>


                <Col lg="6">
                    <Card className="m-b-20">
                        <CardBody>

                            <h4 className="card-title mb-4">Combine Chart</h4>

                            <div className="row text-center mt-4">
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </div>
                            </div>

                            <div id="combine-chart" dir="ltr">
                                <CombineChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>

            </Row>


            <Row>
                <Col lg="6">
                    <Card className="m-b-20">
                        <CardBody>

                            <h4 className="card-title mb-4">Donut Chart</h4>

                            <div className="row text-center mt-4">
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </div>
                            </div>

                            <div id="donut-chart" dir="ltr">
                                <DonutChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>


                <Col lg="6">
                    <Card className="m-b-20">
                        <CardBody>

                            <h4 className="card-title mb-4">Pie Chart</h4>

                            <div className="row text-center mt-4">
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">86541</h5>
                                    <p className="text-muted">Activated</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">2541</h5>
                                    <p className="text-muted">Pending</p>
                                </div>
                                <div className="col-sm-4">
                                    <h5 className="mb-0 font-size-20">102030</h5>
                                    <p className="text-muted">Deactivated</p>
                                </div>
                            </div>

                            <div id="pie-chart" dir="ltr">
                                <PieChart />
                            </div>

                        </CardBody>
                    </Card>
                </Col>

            </Row>

        </React.Fragment>
    );
}

export default connect(null, { setBreadcrumbItems })(ChartsC3);*/



import React ,{useEffect} from 'react';
import simg from "../Dashboard/simg.png";
import col1 from "../Dashboard/col1.png";
import col2 from "../Dashboard/col2.png";
import col3 from "../Dashboard/col3.png";
import col4 from "../Dashboard/col4.png";
import col5 from "../Dashboard/col5.png";
import col6 from "../Dashboard/col6.png";
import col7 from "../Dashboard/col7.png";
import col8 from "../Dashboard/col8.png";
import col9 from "../Dashboard/col9.png";
import col10 from "../Dashboard/col10.png";
import col11 from "../Dashboard/col11.png";
import col12 from "../Dashboard/col12.png";
import col13 from "../Dashboard/col13.png";
import col14 from "../Dashboard/col14.png";
import col15 from "../Dashboard/col15.png";
import col16 from "../Dashboard/col16.png";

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

const ChartsC3 = (props) => {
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
          <h1 style={{ fontSize: "50px" }}><br/><br/>Columns<button className="btn btn-light" style={{ border: "solid 1px black",marginLeft:"400px" }}>view in GitHub</button><br /></h1>
          <p style={{ fontSize: "20px", color: "gray" }}>Learn how to modify columns with a handful of options for alignment, ordering, and offsetting thanks to our flexbox grid system. Plus, see how to use column classes to manage widths of non-grid elements.</p>
        </Col>
        <Col md="1"></Col>
        <Col md="2" style={{ marginLeft: "59%", position: "fixed" }}>
         <div><h4 style={{borderBottom:"1px solid black",width:"130px"}}><br/><br/><br/><br/><br/><br/>On this page</h4>
         How they work<br/>
       Alignment<br/>
        Vertical Alignment<br/> 
        Horizontal Alignment<br/>
       Column wrapping<br/>
Column breaks<br/>
Reordering<br/>
Order Classes<br/>
offsetting Columns<br/>
Offset classes<br/>
margin utilities<br/>
Standalone column classes
       <br/>
    </div>
       </Col>
       <Col md="3" style={{marginLeft:"40px"}}>
          <div><img src={simg} style={{ height: "30%", width: "33%" }} /></div></Col>
        <Col md="3" style={{marginLeft:"40px"}}><div style={{ width: "300px", position: "absolute", right: "200px" }}><u style={{ textDecoration: "none",fontSize:"12px" }}>Build your website for just $3.88/mth.<br />More value and performance with<br /> Namecheap.<br /><br />ads via Carbon.</u></div>
        </Col>
        <Col md="8"style={{marginLeft:"40px"}}>
        <h1><br/>How they works</h1>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><b>Columns build on the grid’s flexbox architecture.</b> Flexbox means we have options for changing individual columns and modifying groups of columns at the row level. You choose how columns grow, shrink, or otherwise change.</p>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><b>When building grid layouts, all content goes in columns.</b> The hierarchy of Bootstrap’s grid goes from container to row to column to your content. On rare occasions, you may combine content and column, but be aware there can be unintended consequences.</p>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><b>Bootstrap includes predefined classes for creating fast, responsive layouts.</b> With six breakpoints and a dozen columns at each grid tier, we have dozens of classes already built for you to create your desired layouts. This can be disabled via Sass if you wish.</p>
        <h1><br/>Alignment</h1>
        <p style={{fontSize:"15px"}}>Use flexbox alignment utilities to vertically and horizontally align columns.</p>
        <h1><br/>Vertical Alignment</h1>
        <div><img src={col1} style={{width: "100%" }} /></div>
        <div><img src={col2} style={{width: "100%" }} /></div><br/>
        <div><img src={col3} style={{width: "100%" }} /></div>
<h1><br/>Horizontal Alignment</h1>
<div><img src={col4} style={{width: "100%" }} /></div>
<div><img src={col5} style={{width: "100%" }} /></div>
<div><img src={col6} style={{width: "100%" }} /></div>
<h1><br/>Column wrapping</h1>
<p style={{fontSize:"15px"}}>If more than 12 columns are placed within a single row, each group of extra columns will, as one unit, wrap onto a new line.</p>
<div><img src={col7} style={{width: "100%" }} /></div>
<h1> <br/>Column breaks</h1>
<p style={{fontSize:"15px"}}>Breaking columns to a new line in flexbox requires a small hack: add an element with width: 100% wherever you want to wrap your columns to a new line. Normally this is accomplished with multiple .rows, but not every implementation method can account for this.</p>
<div><img src={col8} style={{width: "100%" }} /></div>
<p style={{fontSize:"15px"}}>You may also apply this break at specific breakpoints with our responsive display utilities.</p>
<div><img src={col9} style={{width: "100%" }} /></div>
<h1><br/>Reordering</h1>
<h3>Order classes</h3>
<p style={{fontSize:"15px"}}>Use .order- classes for controlling the visual order of your content. These classes are responsive, so you can set the order by breakpoint (e.g., .order-1.order-md-2). Includes support for 1 through 5 across all six grid tiers.</p>
<div><img src={col10} style={{width: "100%" }} /></div>
<p style={{fontSize:"15px"}}>There are also responsive .order-first and .order-last classes that change the order of an element by applying order: -1 and order: 6, respectively. These classes can also be intermixed with the numbered .order-* classes as needed.</p>
<div><img src={col11} style={{width: "100%" }} /></div>
<h1><br/>Offsetting columns</h1>
<p style={{fontSize:"15px"}}>You can offset grid columns in two ways: our responsive .offset- grid classes and our margin utilities. Grid classes are sized to match columns while margins are more useful for quick layouts where the width of the offset is variable.</p>
<h3>Offset classes</h3>
<p style={{fontSize:"15px"}}>Move columns to the right using .offset-md-* classes. These classes increase the left margin of a column by * columns. For example, .offset-md-4 moves .col-md-4 over four columns.</p>
<div><img src={col12} style={{width: "100%" }} /></div>
<p style={{fontSize:"15px"}}>In addition to column clearing at responsive breakpoints, you may need to reset offsets. See this in action in the grid example.</p>
<div><img src={col13} style={{width: "100%" }} /></div>
<h1><br/>Margin utilities</h1>
<p style={{fontSize:"15px"}}>With the move to flexbox in v4, you can use margin utilities like .me-auto to force sibling columns away from one another.</p>
<div><img src={col14} style={{width: "100%" }} /></div>

        <h1><br/>Standalone column classes</h1>
<p style={{fontSize:"15px"}}>The .col-* classes can also be used outside a .row to give an element a specific width. Whenever column classes are used as non direct children of a row, the paddings are omitted.</p>
<div><img src={col15} style={{width: "100%" }} /></div>
<div><img src={col16} style={{width: "100%" }} /></div>

        </Col>
             </Row>
        </React.Fragment>
    )
}
export default connect(null)(ChartsC3);