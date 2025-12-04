/*import React, { useState ,useEffect} from "react"
import {  Row, Col, Card, CardBody } from "reactstrap"

import Knob from "../AllCharts/knob/knob"

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

const ChartsKnob = (props) => {

  document.title = "Jquery Knob Charts | Lexa - Responsive Bootstrap 5 Admin Dashboard";

  const [value, setvalue] = useState(35)
  const [value_cur, setvalue_cur] = useState(29)
  const [value_prev, setvalue_prev] = useState(44)
  const [angle, setangle] = useState(14)
  const [steps, setsteps] = useState(56)
  const [angleArc, setangleArc] = useState(54)
  const [ang_offset_arc, setang_offset_arc] = useState(44)
  const [readonly, setreadonly] = useState(85)

  const handleChange = newValue => {
    setvalue(newValue)
  }
  const handleChangecursor = newValue => {
    setvalue_cur(newValue)
  }
  const handleChangeprev = newValue => {
    setvalue_prev(newValue)
  }

  const breadcrumbItems = [
    { title: "Lexa", link: "#" },
    { title: "Charts", link: "#" },
    { title: "Jquery Knob Chart", link: "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Jquery Knob Chart', breadcrumbItems)
  })


  return (
    <React.Fragment>
      <Row>
        <Col xs="12">
          <Card>
            <CardBody>
              <h4 className="card-title">Examples</h4>
              <p className="card-title-desc">
                Nice, downward compatible, touchable, jQuery dial
                  </p>

              <Row>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">
                      Disable display input
                        </h5>
                    <Knob
                      value={value}
                      height={200}
                      width={150}
                      fgColor="#7a6fbe"
                      displayCustom={() => {
                        return false
                      }}
                      onChange={handleChange}
                    />
                  </div>
                </Col>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">Cursor mode</h5>
                    <Knob
                      value={value_cur}
                      height={200}
                      width={150}
                      fgColor="#4ac18e"
                      cursor={true}
                      displayCustom={() => {
                        return false
                      }}
                      onChange={handleChangecursor}
                    />
                  </div>
                </Col>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">
                      Display previous value
                        </h5>
                    <Knob
                      value={value_prev}
                      height={200}
                      width={150}
                      fgColor="#ffbb44"
                      onChange={handleChangeprev}
                    />
                  </div>
                </Col>
              </Row>

              <Row>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">Angle offset</h5>
                    <Knob
                      value={angle}
                      fgColor="#ea553d"
                      lineCap="round"
                      height={200}
                      width={150}
                      onChange={e => {
                        setangle(e)
                      }}
                    />
                  </div>
                </Col>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">
                      {" "}
                          5-digit values, step 1000
                        </h5>
                    <Knob
                      value={steps}
                      fgColor="#1d1e3a"
                      step={10}
                      height={200}
                      width={150}
                      onChange={e => {
                        setsteps(e)
                      }}
                    />
                  </div>
                </Col>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">
                      Angle offset and arc
                        </h5>
                    <Knob
                      value={angleArc}
                      fgColor="#f06292"
                      angleArc={360}
                      angleOffset={5}
                      cursor={true}
                      height={200}
                      width={150}
                      onChange={e => {
                        setangleArc(e)
                      }}
                    />
                  </div>
                </Col>
              </Row>

              <Row>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">Readonly</h5>
                    <Knob
                      value={readonly}
                      fgColor="#5468da"
                      thickness={0.12}
                      readOnly={true}
                      height={200}
                      width={150}
                      onChange={e => {
                        setreadonly(e)
                      }}
                    />
                  </div>
                </Col>
                <Col lg="4">
                  <div className="text-center" dir="ltr">
                    <h5 className="font-size-14 mb-3">
                      {" "}
                          Angle offset and arc
                        </h5>
                    <Knob
                      value={ang_offset_arc}
                      fgColor="#8d6e63"
                      thickness={0.18}
                      angleArc={300}
                      angleOffset={5}
                      cursor={true}
                      height={200}
                      width={150}
                      onChange={e => {
                        setang_offset_arc(e)
                      }}
                    />
                  </div>
                </Col>
              </Row>
            </CardBody>
          </Card>
        </Col>
      </Row>

    </React.Fragment>
  )
}

export default connect(null, { setBreadcrumbItems })(ChartsKnob);*/




import React ,{useEffect} from 'react';
import simg from "../Dashboard/simg.png";
import gut1 from "../Dashboard/gut1.png";
import gut2 from "../Dashboard/gut2.png";
import gut3 from "../Dashboard/gut3.png";
import gut4 from "../Dashboard/gut4.png";
import gut5 from "../Dashboard/gut5.png";
import gut6 from "../Dashboard/gut6.png";
import gut7 from "../Dashboard/gut7.png";
import gut8 from "../Dashboard/gut8.png";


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

const ChartsKnob = (props) => {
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
          <h1 style={{ fontSize: "50px" }}><br/><br/>Gutters<button className="btn btn-light" style={{ border: "solid 1px black",marginLeft:"450px" }}>view in GitHub</button><br /></h1>
          <p style={{ fontSize: "20px", color: "gray" }}>Gutters are the padding between your columns, used to responsively space and align content in the Bootstrap grid system.</p>
        </Col>
        <Col md="1"></Col>
        <Col md="2" style={{ marginLeft: "59%", position: "fixed",color:"gray" }}>
         <div><h4 style={{borderBottom:"1px solid black",width:"130px"}}><br/><br/><br/><br/><br/>On this page</h4>
         How they work<br/>
      Horizontal Gutters<br/>
Vertical Gutters<br/>
Horizontal&Vertical Gutters<br/>
Row Column Gutters<br/>
No Gutters<br/>
change the Gutters
       <br/>
    </div>
       </Col>
       <Col md="3" style={{marginLeft:"40px"}}>
          <div><img src={simg} style={{ height: "30%", width: "33%" }} /></div></Col>
          <Col md="3"><div style={{ width: "300px", position: "absolute", right: "200px" }}><u style={{ textDecoration: "none",fontSize:"12px" }}>Design and Developemnt<br />tips in your inbox.Every<br />Weakday<br/>ads via Carbon</u></div>
        </Col>
        <Col md="8"style={{marginLeft:"40px"}}>
        <h1><br/>How they works</h1>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><b>Gutters are the gaps between column content, created by horizontal padding.</b> We set padding-right and padding-left on each column, and use negative margin to offset that at the start and end of each row to align content.</p>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><b> Gutters start at 1.5rem (24px) wide.</b> This allows us to match our grid to the padding and margin spacers scale.</p>
        <p style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><b> Gutters can be responsively adjusted.</b> Use breakpoint-specific gutter classes to modify horizontal gutters, vertical gutters, and all gutters.</p>
        <h1><br/>Horizontal Gutters</h1>
        <p style={{fontSize:"15px"}}><span style={{color:"red"}}>.gx-* </span> classes can be used to control the horizontal gutter widths. The .container or .container-fluid parent may need to be adjusted if larger gutters are used too to avoid unwanted overflow, using a matching padding utility. For example, in the following example we’ve increased the padding with .px-4:</p>
        <div><img src={gut1} style={{width: "100%" }} /></div><br/>
        <p style={{fontSize:"15px"}}>An alternative solution is to add a wrapper around the .row with the .overflow-hidden class:</p>
        <div><img src={gut2} style={{width: "100%" }} /></div><br/>
<h1><br/>Vertical Gutters</h1>
<p  style={{fontSize:"15px"}}><span style={{color:"red"}}>.gy-* </span> classes can be used to control the vertical gutter widths. Like the horizontal gutters, the vertical gutters can cause some overflow below the .row at the end of a page. If this occurs, you add a wrapper around .row with the .overflow-hidden class:</p>
<div><img src={gut3} style={{width: "100%" }} /></div>
<h1><br/>Horizontal & vertical gutters</h1>
<p style={{fontSize:"15px"}}>.g-* classes can be used to control the horizontal gutter widths, for the following example we use a smaller gutter width, so there won’t be a need to add the .overflow-hidden wrapper class.</p>
<div><img src={gut4} style={{width: "100%" }} /></div>
<h1> <br/>Row columns gutters</h1>
<p style={{fontSize:"15px"}}>Gutter classes can also be added to row columns. In the following example, we use responsive row columns and responsive gutter classes.</p>
<div><img src={gut5} style={{width: "100%" }} /></div>
<div><img src={gut6} style={{width: "100%" }} /></div>
<h1><br/>No gutters</h1>
<p style={{fontSize:"15px"}}>The gutters between columns in our predefined grid classes can be removed with .g-0. This removes the negative margins from .row and the horizontal padding from all immediate children columns.</p>
<b style={{fontSize:"15px"}}>Need an edge-to-edge design?</b><a> Drop the parent .container or .container-fluid.</a>
<p style={{fontSize:"15px"}}>In practice, here’s how it looks. Note you can continue to use this with all other predefined grid classes (including column widths, responsive tiers, reorders, and more).</p>
<div><img src={gut7} style={{width: "100%" }} /></div>
<h1>Change the gutters</h1>
<p style={{fontSize:"15px"}}>Classes are built from the $gutters Sass map which is inherited from the $spacers Sass map.</p>
<div><img src={gut8} style={{width: "100%" }} /></div>

        </Col>
             </Row>
        </React.Fragment>
    )
}
export default connect(null)(ChartsKnob);