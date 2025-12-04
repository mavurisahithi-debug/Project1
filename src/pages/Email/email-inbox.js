import React ,{useEffect} from "react"
import { connect } from "react-redux";


import { Link } from "react-router-dom"
import { Row, Col, Button, Input, Label, Card } from "reactstrap"

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

//Import Email Sidebar
import EmailSideBar from "./email-sidebar"

//Import Email Topbar
import EmailToolbar from "./email-toolbar"
import simg from "../Dashboard/simg.png";

const EmailInbox = (props) => {

  document.title = "Inbox | Lexa - Responsive Bootstrap 5 Admin Dashboard";


  const breadcrumbItems = [
    { title: "Lexa", link: "#" },
    { title: "Email", link: "#" },
    { title: "Inbox", link: "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Customize', breadcrumbItems)
  })
  return (
  <React.Fragment>
  <Row style={{paddingBottom:"8%",backgroundColor:"white"}}>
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
    <Col md="12" style={{marginLeft:"40px"}}>
    <h1 style={{fontSize:"50px"}}> <br/><br/>Customize<button className="btn btn-light" style={{border:"solid 1px black",marginLeft:"400px"}}>view in GitHub</button><br />        </h1>
    <p style={{fontSize:"20px",color:"black"}}>Learn how to theme, customize, and extend Bootstrap with Sass, a<br />boatload of global options, an expansive color system, and more.</p>
    </Col>
    
    <Col md="3" style={{marginLeft:"40px"}}>
    <div><img src={simg} style={{height:"30%", width:"33%"}} /></div></Col>
    <Col md="3"><div style={{ width:"300px",position:"absolute", right:"200px"}}><u style={{textDecoration:"none"}}>Build your website for just $3.88/mth.<br />More value and performance with<br/> Namecheap.<br/><br />ads via Carbon.</u></div>
  </Col>
  </Row>
  <Row style={{backgroundColor:"white"}}>
  <Col md="4" style={{marginLeft:"40px"}}><h2 style={{color:"#0D6EFD"}}>Sass</h2>
  <p style={{color:'#6C757D',fontSize:'16px'}}>
  Utilize our source Sass files to take advantage of<br/> variables, maps, mixins, and functions.</p>
  </Col>
  <Col md="4" style={{marginLeft:"40px"}}><h2 style={{color:"#0D6EFD"}}>options</h2>
  <p style={{color:'#6C757D',fontSize:'16px'}}>
  Customize Bootstrap with built-in variables to<br/> easily toggle global CSS preferences.</p>
  </Col>
  </Row>
  <Row  style={{backgroundColor:"white"}}>
  <Col md="4" style={{marginLeft:"40px"}}><h2 style={{color:"#0D6EFD"}}>Color</h2>
  <p style={{color:'#6C757D',fontSize:'16px'}}>
  Learn about and customize the color systems thatsupport the entire toolkit.</p>
  </Col>
  <Col md="4" style={{marginLeft:"40px"}}><h2 style={{color:"#0D6EFD"}}>Components</h2>
  <p style={{color:'#6C757D',fontSize:'16px'}}>Learn how we build nearly all our components
  <br/>responsively and with base and modifier classes.</p>
  </Col>
  </Row>
  <Row  style={{backgroundColor:"white"}}>
  <Col md="4" style={{marginLeft:"40px"}}><h2 style={{color:"#0D6EFD"}}>CSS variables</h2>
  <p style={{color:'#6C757D',fontSize:'16px'}}>
  Use Bootstrap's CSS custom properties for fast<br/>and forward-looking design and development.</p>
  </Col>
  <Col md="4" style={{marginLeft:"40px"}}><h2 style={{color:"#0D6EFD"}}>Optimize</h2>
  <p style={{color:'#6C757D',fontSize:'16px'}}>
  Keep your projects lean, responsive, and<br/>maintainable so you can deliver the best<br/>experience.</p>
  </Col>
  </Row>
  <Row style={{backgroundColor:"white"}} >
  <h1 style={{marginLeft:"40px"}}><br/><br/>Overview</h1>
  <p style={{fontSize:'17px',marginLeft:"40px"}}>There are multiple ways to customize Bootstrap. Your best path can depend on your project, the<br/>complexity of your build tools, the version of Bootstrap you’re using, browser support, and more.<br/><br/>Our two preferred methods are:<br/><br/>1.Using Bootstrap<a href="https://getbootstrap.com/docs/5.0/getting-started/download/#package-managers" style={{color:"#0D6EFD",textDecorationLine:"underline",marginLeft:"10px",marginRight:"10px"}}><u>via package manager</u></a>so you can use and extend our source files.<br/>2.Using Bootstrap’s compiled distribution files or<a href="https://getbootstrap.com/docs/5.0/getting-started/download/#cdn-via-jsdelivr" style={{color:"#0D6EFD",textDecorationLine:"underline",marginLeft:"10px",marginRight:"10px"}}><u> jsDelivr</u></a>so you can add onto or override<br/>Bootstrap’s styles.<br/><br/>While we cannot go into details here on how to use every package manager, we can give some<br/>guidance on<a href="https://getbootstrap.com/docs/5.0/customize/sass/ " style={{color:"#0D6EFD",textDecorationLine:"underline",marginLeft:"10px",marginRight:"10px"}}><u> using Bootstrap with your own Sass compiler.</u></a><br/><br/>For those who want to use the distribution files, review the <a href="https://getbootstrap.com/docs/5.0/getting-started/introduction/" style={{color:"#0D6EFD",textDecorationLine:"underline",marginLeft:"10px",marginRight:"10px"}}><u> getting started page </u></a>for how to include<br/> those files and an example HTML page. From there, consult the docs for the layout, components, and<br/> behaviors you’d like to use.<br/><br/>As you familiarize yourself with Bootstrap, continue exploring this section for more details on how to<br/>utilize our global options, making use of and changing our color system, how we build our<br/>components, how to use our growing list of CSS custom properties, and how to optimize your code<br/>when building with Bootstrap.</p>
   
  <h1 style={{marginTop:"20px",marginLeft:"40px"}}>CSPs and embedded SVGs</h1><p  style={{fontSize:'17px',marginLeft:"60px"}}>Several Bootstrap components include embedded SVGs in our CSS to style components consistently<br/>and easily across browsers and devices. <b>For organizations with more strict CSP configurations,</b> we’ve<br/>documented all instances of our embedded SVGs (all of which are applied via <b style={{ color:"#D63384"}}>background-image</b>) so you<br/>can more thoroughly review your options.<br/><br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/components/accordion/"><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Accordion</u></a><br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/components/close-button/"><u  style={{color:" #0D6EFD",marginLeft:"5px",marginRight:"5px"}}>Close button</u></a>(used in alerts and modals)<br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/forms/checks-radios/"><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Form checkboxes and radio buttons</u></a><br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/forms/validation/#server-side "><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Form switches</u></a><br/><b>.</b><a href=""><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Form validation icons</u></a><br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/forms/select/"><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Select menus</u></a><br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/components/carousel/#with-controls"><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Carousel controls</u></a><br/><b>.</b><a href="https://getbootstrap.com/docs/5.0/components/navbar/#responsive-behaviors"><u  style={{color:" #0D6EFD",marginLeft:"5px"}}>Navbar toggle buttons</u></a><br/><br/>Based on<a href="https://github.com/twbs/bootstrap/issues/25394"><u style={{color:" #0D6EFD",marginLeft:"5px"}}>community conversation</u></a>,some options for addressing this in your own codebase include<br/>replacing the URLs with locally hosted assets, removing the images and using inline images (not<br/>possible in all components), and modifying your CSP. Our recommendation is to carefully review your<br/>own security policies and decide on the best path forward, if necessary.</p>
  </Row>
 
   
</React.Fragment>
)
} 

export default connect(null, { setBreadcrumbItems })(EmailInbox);