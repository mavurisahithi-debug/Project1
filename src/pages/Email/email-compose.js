import React, { useEffect } from "react"
import { Row, Col, Card, Input } from "reactstrap"
import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

//Import Email Sidebar
import EmailSideBar from "./email-sidebar"
import { Editor } from "react-draft-wysiwyg"
import simg from "../Dashboard/simg.png";


const EmailCompose = (props) => {
    document.title = "Email Compose | Lexa - Responsive Bootstrap 5 Admin Dashboard";

    const breadcrumbItems = [
        { title: "Lexa", link: "#" },
        { title: "Email", link: "#" },
        { title: " options", link: "#" },
    ]

    useEffect(() => {
        props.setBreadcrumbItems('Email Compose', breadcrumbItems)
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
          <Col md="12" >
          <h1 style={{fontSize:"50px", marginLeft:"40px"}}><br/>Options<button className="btn btn-light" style={{border:"solid 1px black",marginLeft:"560px"}}>view in GitHub</button><br /></h1>
          <p style={{fontSize:"20px",color:"black",marginLeft:"40px"}}>Quickly customize Bootstrap with built-in variables to easily toggle global<br />CSS preferences for controlling style and behavior.</p>
          </Col>
          <Col md="4" style={{marginLeft:"40px"}}>
      <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}><img src={simg} style={{height:"30%", width:"33%"}} /></div></Col>
      <Col md="3" style={{marginLeft:"40px"}}><div style={{ width:"300px",position:"absolute", right:"260px"}}><u style={{textDecoration:"none"}}><br/>Build your website for just $3.88/mth.<br />More value and performance with<br/> Namecheap.<br/>ads via Carbon.</u></div>
    </Col>
        <Col md="12" style={{marginLeft:"40px"}}>
        <p style={{fontSize:"17px",color:"black"}}><br/><br/>Customize Bootstrap with our built-in custom variables file and easily toggle global CSS preferences<br />with new <b style={{color:"#CC3300"}}>$enable-*</b> Sass variables. Override a variable’s value and recompile with <b style={{color:"#CC3300"}}>npm run test </b> as<br/>needed.<br/><br/>You can find and customize these variables for key global options in Bootstrap’s<b style={{color:"#CC3300"}}> scss/_variables.scss</b><br/>file. </p>
         </Col>
         </Row>
         <Row style={{paddingBottom:"8%",backgroundColor:"white",padding:"20px"}}>
            
         <Col md="8" style={{marginLeft:"40px"}}>
           <div style={{borderBottom:"solid 2px black"}}>
            <b style={{fontSize:"17px"}}>Variable</b>
            <b style={{marginLeft:"230px",fontSize:"17px"}}>infix</b>
            <b style={{marginLeft:"230px",fontSize:"17px"}}>dimensions</b>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a style={{color:"#D63384"}}>$spacer</a>
            <a style={{marginLeft:"250px"}}>None</a>
            <a style={{marginLeft:"240px"}}>&lt;576px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-rounded</a>
            <a style={{marginLeft:"190px"}}>sm</a>
            <a style={{marginLeft:"250px"}}>≥576px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-shadows</a>
            <a style={{marginLeft:"190px"}}>md</a>
            <a style={{marginLeft:"250px"}}>≥768px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-gradients</a>
            <a style={{marginLeft:"190px"}}>lg</a>
            <a style={{marginLeft:"260px"}}>≥992px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-transitions</a>
            <a style={{marginLeft:"185px"}}>xl</a>
            <a style={{marginLeft:"255px"}}>≥1200px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}> $enable-reduced-motion</a>
            <a style={{marginLeft:"145px"}}>xxl</a>
            <a style={{marginLeft:"260px"}}>≥1400px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a style={{color:"#D63384"}}>$spacer</a>
            <a style={{marginLeft:"250px"}}>None</a>
            <a style={{marginLeft:"240px"}}>&lt;576px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-rounded</a>
            <a style={{marginLeft:"190px"}}>sm</a>
            <a style={{marginLeft:"250px"}}>≥576px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-shadows</a>
            <a style={{marginLeft:"190px"}}>md</a>
            <a style={{marginLeft:"250px"}}>≥768px</a>
           </div>
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-gradients</a>
            <a style={{marginLeft:"190px"}}>lg</a>
            <a style={{marginLeft:"260px"}}>≥992px</a>
           </div> 
           <div style={{borderBottom:"solid 2px whitesmoke",padding:"5px"}}>
            <a  style={{color:"#D63384"}}>$enable-gradients</a>
            <a style={{marginLeft:"190px"}}>lgg</a>
            <a style={{marginLeft:"260px"}}>≥962px</a>
           </div> 
           
           </Col>

</Row>       
         
      </React.Fragment>
      )
      } 

export default connect(null, { setBreadcrumbItems })(EmailCompose);