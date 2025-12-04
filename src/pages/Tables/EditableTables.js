/*import React,{useEffect} from "react"

import { Row, Col, Card, CardBody, CardTitle } from "reactstrap"
// Editable
import BootstrapTable from "react-bootstrap-table-next"
import cellEditFactory from "react-bootstrap-table2-editor"

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

const products = [
  { id: 1, age: 25, qty: 1500, cost: 1000 },
  { id: 2, age: 34, qty: 1900, cost: 1300 },
  { id: 3, age: 67, qty: 1300, cost: 1300 },
  { id: 4, age: 23, qty: 1100, cost: 6400 },
  { id: 5, age: 78, qty: 1400, cost: 4000 },
]

const columns = [
  {
    dataField: "id",
    text: "ID",
  },
  {
    dataField: "age",
    text: "Age(AutoFill)",
  },
  {
    dataField: "qty",
    text: "Qty(AutoFill and Editable)",
  },
  {
    dataField: "cost",
    text: "Cost(Editable)",
  },
]

const EditableTables = (props) => {
  document.title = "Editable Table | Lexa - Responsive Bootstrap 5 Admin Dashboard";

  const breadcrumbItems = [
    { title: "Lexa", link: "#" },
    { title: "Tables", link: "#" },
    { title: "Editable Table", link: "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Editable Table', breadcrumbItems)
  })

  return (
    <React.Fragment>

      <Row>
        <Col>
          <Card>
            <CardBody>
              <CardTitle className="h4">Datatable Editable </CardTitle>

              <div className="table-responsive">
                <BootstrapTable
                  keyField="id"
                  data={products}
                  columns={columns}
                  cellEdit={cellEditFactory({ mode: "click" })}
                />
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

    </React.Fragment>
  )
}

export default connect(null, { setBreadcrumbItems })(EditableTables);*/




import React,{useEffect} from "react"

import { Row, Col, Card, CardBody, CardTitle } from "reactstrap"
// Editable
import BootstrapTable from "react-bootstrap-table-next"
import cellEditFactory from "react-bootstrap-table2-editor"

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";
import simg from "../Dashboard/simg.png";
import img from "../Dashboard/i1.png";
import img1 from "../Dashboard/i2.png";
import img2 from "../Dashboard/i3.png";
import img3 from "../Dashboard/i4.png";
import img4 from "../Dashboard/i5.png";
import img5 from "../Dashboard/i6.png";
import img6 from "../Dashboard/i7.png";
import tab from "../Dashboard/b1.png";
import tab1 from "../Dashboard/b2.png";
import tab2 from "../Dashboard/b3.png";
import tab4 from "../Dashboard/b5.png";
import tab5 from "../Dashboard/b6.png";
import tab6 from "../Dashboard/b7.png";
import tab7 from "../Dashboard/b8.png";
import tab8 from "../Dashboard/b9.png";
import tab9 from "../Dashboard/b10.png";
import tab10 from "../Dashboard/b11.png";
import tab11 from "../Dashboard/b12.png";
import tab12 from "../Dashboard/b13.png";
import tab13 from "../Dashboard/b14.png";
import tab14 from "../Dashboard/b15.png";
import tab15 from "../Dashboard/b16.png";
import tab16 from "../Dashboard/b17.png";
import tab17 from "../Dashboard/b18.png";
import tab18 from "../Dashboard/b19.png";



const products = [
  { id: 1, age: 25, qty: 1500, cost: 1000 },
  { id: 2, age: 34, qty: 1900, cost: 1300 },
  { id: 3, age: 67, qty: 1300, cost: 1300 },
  { id: 4, age: 23, qty: 1100, cost: 6400 },
  { id: 5, age: 78, qty: 1400, cost: 4000 },
]

const columns = [
  {
    dataField: "id",
    text: "ID",
  },
  {
    dataField: "age",
    text: "Age(AutoFill)",
  },
  {
    dataField: "qty",
    text: "Qty(AutoFill and Editable)",
  },
  {
    dataField: "cost",
    text: "Cost(Editable)",
  },
]

const EditableTables = (props) => {
  document.title = "Editable Table | Lexa - Responsive Bootstrap 5 Admin Dashboard";

  const breadcrumbItems = [
    { title: "Lexa", link: "#" },
    { title: "Tables", link: "#" },
    { title: "Tables", link: "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Editable Table', breadcrumbItems)
  })

  return (
    <React.Fragment>
    <Row style={{paddingBottom:"8%",backgroundColor:"white",padding:"20px"}}>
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
      <Col md="10" style={{ backgroundColor:"white"}}>
      <h1 style={{fontSize:"50px"}}><br/>Tables<button className="btn btn-light" style={{border:"solid 1px black",marginLeft:"550px"}}>view in GitHub</button><br /></h1>
      <p style={{fontSize:"23px",color:"black"}}>Documentation and examples for opt-in styling of tables (given their<br />prevalent use in JavaScript plugins) with Bootstrap. </p></Col>
      <Col md="2" style={{ marginLeft: "59%", position: "fixed" }} className="topics">
          <h4 style={{borderBottom:"1px solid black",width:"130px"}}><br/><br/><br/>On this page</h4>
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
      
      <Col md="4" >
      <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}><img src={simg} style={{height:"30%", width:"33%"}} /></div></Col>
      <Col md="3"><div style={{ width:"300px",position:"absolute", right:"260px"}}><u style={{textDecoration:"none"}}><br/>Build your website for just $3.88/mth.<br />More value and performance with<br/> Namecheap.<br/>ads via Carbon.</u></div>
    </Col>
    <h1><br/>Overview</h1>
    <p style={{fontSize:"17px"}}>Due to the widespread use of &lt;table&gt; elements across third-party widgets like calendars and date<br/>pickers, Bootstrap’s tables are opt-in. Add the base class .table to any &lt;table&gt;, then extend with our<br/>optional modifier classes or custom styles. All table styles are not inherited in Bootstrap, meaning any<br/>nested tables can be styled independent from the parent.<br/><br/>Using the most basic table markup, here’s how .table-based tables look in Bootstrap.<Col md="8">
    <br/><div style={{ borderRadius:"4px" }}><img src={tab} style={{height:"30%", width:"102%"}} /></div></Col><Col md="8">
  <div style={{ borderRadius:"4px" }}><img src={tab1} style={{height:"30%", width:"102%"}} /></div></Col></p>
    <h1><br/>Variants</h1>
    <p style={{fontSize:"17px"}} >Use contextual classes to color tables, table rows or individual cells<Col md="8">
   </Col><Col md="8">
    <div style={{ borderRadius:"4px" }}><img src={tab2} style={{height:"30%", width:"102%"}} /></div></Col>
  <Col md="8">
    <div style={{ borderRadius:"4px" }}><br/><img src={tab4} style={{height:"30%", width:"102%"}} /></div></Col>
  
  </p>
  <h1><br/>Accented tables</h1>
 
    <h1><br/>Striped rows</h1>
    <p style={{fontSize:"17px"}}>Use .table-striped to add zebra-striping to any table row within the  . &lt;tbody&gt;  <Col md="8">
  <div style={{ borderRadius:"4px" }}><br/><img src={tab5} style={{height:"30%", width:"102%"}} /></div></Col></p>
  <p  style={{fontSize:"17px"}}>These classes can also be added to table variants: <Col md="8">
  <br/><div style={{ borderRadius:"4px" }}><img src={tab6} style={{height:"30%", width:"102%"}} /></div><br/></Col> <Col md="8">
<div style={{ borderRadius:"4px" }}><img src={tab7} style={{height:"30%", width:"102%"}} /></div><br/></Col></p>
<h1>Hoverable rows</h1><p  style={{fontSize:"17px"}}>Add .table-hover to enable a hover state on table rows within a &lt;tbody&gt;.
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab8} style={{height:"30%", width:"102%"}} /></div><br/></Col>
<Col md="8">
<div style={{ borderRadius:"4px" }}><img src={tab9} style={{height:"30%", width:"102%"}} /></div><br/></Col>
These hoverable rows can also be combined with the striped variant:
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab10} style={{height:"30%", width:"102%"}} /></div><br/></Col>
</p>
<h1>Active tables</h1><p  style={{fontSize:"17px"}}>Highlight a table row or cell by adding a .table-active class.
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab11} style={{height:"30%", width:"102%"}} /></div><br/></Col>
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab12} style={{height:"30%", width:"102%"}} /></div><br/></Col>
</p>
<h1>Responsive tables</h1><p style={{fontSize:"17px"}}>Responsive tables allow tables to be scrolled horizontally with ease. Make any table responsive across<br/>all viewports by wrapping a .table with .table-responsive. Or, pick a maximum breakpoint with which<br/>to have a responsive table up to by using .table-responsive .
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab13} style={{height:"30%", width:"102%"}} /></div><br/></Col>

</p>
<h1>Always responsive</h1>
<p style={{fontSize:"17px"}}>Across every breakpoint, use .table-responsive for horizontally scrolling tables.
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab14} style={{height:"30%", width:"102%"}} /></div><br/></Col>
</p>
<h1>Breakpoint specific</h1><p style={{fontSize:"17px"}}>Use .table-responsive as needed to create responsive tables up to a particular breakpoint. <br/>From that breakpoint and up, the table will behave normally and not scroll horizontally.<br/><br/><b style={{fontSize:"17px"}}>These tables may appear broken until their responsive styles apply at specific viewport widths.</b>
<Col md="8">
<br/><div style={{ borderRadius:"4px" }}><img src={tab15} style={{height:"30%", width:"102%"}} /></div><br/></Col>
<Col md="8"><div style={{ borderRadius:"4px" }}><img src={tab15} style={{height:"30%", width:"102%"}} /></div><br/></Col>
<Col md="8"><div style={{ borderRadius:"4px" }}><img src={tab15} style={{height:"30%", width:"102%"}} /></div><br/></Col>
<Col md="8"><div style={{ borderRadius:"4px" }}><img src={tab15} style={{height:"30%", width:"102%"}} /></div><br/></Col>
<Col md="8"><div style={{ borderRadius:"4px" }}><img src={tab15} style={{height:"30%", width:"102%"}} /></div><br/></Col></p>
  <h1>Sass</h1><br/><br/><br/>
  <h1>Variables</h1>
    <Col md="8">
  <br/><div style={{ borderRadius:"4px" }}><img src={tab16} style={{height:"30%", width:"102%"}} /></div></Col>
  <Col md="8">
  <div style={{ borderRadius:"4px" }}><img src={tab17} style={{height:"30%", width:"102%"}} /></div><br/></Col>
 <h1><br/>Loop</h1>
 <Col md="8">
  <br/><div style={{ borderRadius:"4px" }}><img src={tab18} style={{height:"30%", width:"102%"}} /></div></Col>
  <h1><br/>Customizing</h1>
  <p style={{fontSize:"17px"}}>The factor variables ($table-striped-bg-factor, $table-active-bg-factor &<br/> $table-hover-bg-factor) are used to determine the contrast in table variants.<br/>Apart from the light & dark table variants, theme colors are lightened by the <br/>$table-bg-level variable.</p>


   </Row>
    
    

    
   
     
  </React.Fragment>
  )
}

export default connect(null, { setBreadcrumbItems })(EditableTables);
