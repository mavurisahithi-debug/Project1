import React , {useEffect} from "react"
import { Link } from "react-router-dom"
import { Row, Col, Card, CardBody } from "reactstrap"

import { connect } from "react-redux";

//Import Image
import avatar1 from "../../assets/images/users/user-1.jpg"
import img3 from "../../assets/images/small/img-3.jpg"
import img4 from "../../assets/images/small/img-4.jpg"

import { setBreadcrumbItems } from '../../store/actions';

//Import Email Sidebar
import EmailSideBar from "./email-sidebar"

//Import Email Topbar
import EmailToolbar from "./email-toolbar"
import Bootlogo from "../Dashboard/simg.png";
import logo from "../Dashboard/p1.png";
import logo2 from "../Dashboard/p2.png";
import logo3 from "../Dashboard/p3.png";
import logo4 from "../Dashboard/p4.png";
import logo5 from "../Dashboard/p5.png";
import logo6 from "../Dashboard/p6.png";
import logo7 from "../Dashboard/p7.png";




const EmailRead = (props) => {
  document.title = "Email Read | Lexa - Responsive Bootstrap 5 Admin Dashboard";


  const breadcrumbItems = [
    { title: "Lexa", link: "#" },
    { title: "Email", link: "#" },
    { title: "Email Read", link: "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Sass', breadcrumbItems)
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
      <h1 style={{fontSize:"50px"}}><br/>Sass<button className="btn btn-light" style={{border:"solid 1px black",marginLeft:"600px"}}>view in GitHub</button><br /></h1>
      <p style={{fontSize:"20px",color:"black"}}>Utilize our source Sass files to take advantage of variables, maps, mixins,<br />and functions to help you build faster and customize your project.</p>
      </Col>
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
      <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}><img src={Bootlogo} style={{height:"30%", width:"33%"}} /></div></Col>
      <Col md="3"><div style={{ width:"300px",position:"absolute", right:"260px"}}><u style={{textDecoration:"none"}}><br/>Build your website for just $3.88/mth.<br />More value and performance with<br/> Namecheap.<br/>ads via Carbon.</u></div>
    </Col>
    </Row>
    <Row style={{ fontSize:"15px",backgroundColor:"white",padding:"20px"}}>
      <Col><p>Utilize our source Sass files to take advantage of variables, maps, mixins, and more.<br/><br/><h1>File structure</h1>Whenever possible, avoid modifying Bootstrap’s core files. For Sass, that means creating your own<br/>stylesheet that imports Bootstrap so you can modify and extend it. Assuming you’re using a package<br/>manager like npm, you’ll have a file structure that looks like this:</p>
      </Col>
      <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
      <p style={{padding:"40px"}}>your-project/<br/>
├── scss<br/>
│   └── custom.scss<br/>
└── node_modules/<br/>
    └── bootstrap<br/>
        ├── js<br/>
        └── scss<br/></p>
        </Col></div><p>If you’ve downloaded our source files and aren’t using a package manager, you’ll want to manually<br/> setup something similar to that structure, keeping Bootstrap’s source files separate from your own.
      </p>
      <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
      <p style={{padding:"40px"}}>your-project/<br/>
      your-project/<br/>
├── scss<br/>
│   └── custom.scss<br/>
└── bootstrap/<br/>
    ├── js<br/>
    └── scss<br/></p>
        </Col></div><br/><br/><br/>
        <h1>Importing</h1>
        <p>In your <b style={{color:"#D63384"}}>custom.scss</b>, you’ll import Bootstrap’s source Sass files. You have two options: include all of<br/>Bootstrap, or pick the parts you need. We encourage the latter, though be aware there are some<br/>requirements and dependencies across our components. You also will need to include some JavaScript<br/>for our plugins.</p>
        <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
       <p style={{padding:"40px",color:"#727272"}}>// Custom.scss<br/>
// Option A: Include all of Bootstrap<br/><br/>

// Include any default variable overrides here (though functions won't be available)<br/><br/>

<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>@import</b> "../node_modules/bootstrap/scss/bootstrap";</p>

// Then add additional custom code here</p>
      
        </Col></div>
        <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
       <p style={{padding:"40px",color:"#727272"}}>// Custom.scss<br/>
       // Option B: Include parts of Bootstrap<br/><br/>

       // 1. Include functions first (so you can manipulate colors, SVGs, calc, etc)<br/><br/>

<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}> @import</b> "../node_modules/bootstrap/scss/functions";</p>// 2. Include any default variable overrides here<br/><br/>// 3. Include remainder of required Bootstrap stylesheets<br/><br/><p style={{color:"#CC3300"}}><b style={{color:"#006699"}}> @import</b> "../node_modules/bootstrap/scss/variables";</p><p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/mixins";</p><br/>// 4. Include any optional Bootstrap components as you like
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}><br/>@import </b>"../node_modules/bootstrap/scss/root";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/reboot";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/type";
</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/images";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b> "../node_modules/bootstrap/scss/containers";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/grid";</p>// 5. Add additional custom code here
</p>
      
        </Col></div>
        <p> With that setup in place, you can begin to modify any of the Sass variables and maps in your<br/><b style={{color:"#D63384"}}>custom.scss</b>.You can also start to add parts of Bootstrap under the<b style={{color:"#D63384"}}>// Optional</b> section as needed. We<br/>suggest using the full import stack from our <b style={{color:"#D63384"}}> bootstrap.scss </b>file as your starting point.</p>

        <h1>Variable defaults</h1>
        <p>Every Sass variable in Bootstrap includes the <b style={{color:"#D63384"}}>!default </b>flag allowing you to override the variable’s<br/>default value in your own Sass without modifying Bootstrap’s source code. Copy and paste variables as<br/>it won’t be re-assigned by the default values in Bootstrap.</p>
        <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}>
       <p style={{padding:"40px",color:"#727272"}}>// Required

<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}> @import</b> "../node_modules/bootstrap/scss/functions";</p>// Default variable overrides<br/><p style={{color:"#CC3300"}}><b style={{color:"black"}}>$body-bg: <b style={{color:" #CC3300"}}>#000;</b><br/>
$body-color: <b style={{color:" #CC3300"}}>#111;</b> </b></p>
<p style={{color:"#727272"}}>// Required</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>@import </b>"../node_modules/bootstrap/scss/variables";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>@import </b>"../node_modules/bootstrap/scss/mixins";
</p>
<p style={{color:"#727272"}}>// Optional Bootstrap components here</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/root";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b> "../node_modules/bootstrap/scss/ reboot";</p>
<p style={{color:"#CC3300"}}><b style={{color:"#006699"}}>  @import </b>"../node_modules/bootstrap/scss/type";</p> 
</p>
      
        </Col></div>
        <h1>Modify map</h1>
        <p> All variables in the  <b style={{color:"#D63384"}}> $theme-colors </b>map are defined as standalone variables. To modify an existing color<br/>in our<b style={{color:"#D63384"}}> $theme-colors </b>map, add the following to your custom Sass file:</p>

        <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px",padding:"20px" }}>
        <p style={{color:"#CC3300"}}><b style={{color:"black"}}>$primary: <b style={{color:" #CC3300"}}>#0074d9;</b><br/>$danger: <b style={{color:" #CC3300"}}>#ff4136;</b> </b></p>
       
      
        </Col></div><br/>
        <p><br/>Later on, these variables are set in Bootstrap’s<b style={{color:"#D63384"}}> $theme-colors  </b> map: </p>
        
        <div><Col md="8" style={{ backgroundColor: "#F8F9FA",borderRadius:"4px",padding:"20px" }}>
        <b style={{color:"black"}}>$theme-colors: (</b>
        <p style={{color:"#CC3300"}}><b style={{color:"#CC3300"}}>$primary: <b style={{color:" black"}}>#0074d9;</b><br/>$danger: <b style={{color:" black"}}>#ff4136;</b> </b></p>
        <b style={{color:"black"}}>)</b>
       
      
        </Col></div><br/>
        <h1><br/>Add to map</h1>
        <p> All variables in the  <b style={{color:"#D63384"}}> $theme-colors </b>map are defined as standalone variables. To modify an existing color<br/>in our<b style={{color:"#D63384"}}> $theme-colors </b>map, add the following to your custom Sass file<b style={{color:"#D63384"}}> 
          $custom-colors</b> map and<br/> merge it with <b style={{color:"#D63384"}}> $theme-colors </b></p>
          <Col md="8">
        <div style={{ borderRadius:"4px" }}><img src={logo} style={{height:"30%", width:"102%"}} /></div></Col>
        <h1><br/>Remove from map</h1>
        <p> All variables in the  <b style={{color:"#D63384"}}> $theme-colors </b>map are defined as standalone variables. To modify an existing color<br/>between our requirements and options:</p>
        <Col md="8">
        <div style={{ borderRadius:"4px" }}><img src={logo2} style={{height:"30%", width:"102%"}} /></div></Col>
        <h1><br/>Required keys</h1>
        <p> Bootstrap assumes the presence of some specific keys within Sass maps as we used and extend these<br/>ourselves. As you customize the included maps, you may encounter errors where a specific Sass map’s<br/>key is being used.<br/><br/>For example, we use the<b style={{color:"#D63384"}}> primary </b>,<b style={{color:"#D63384"}}>  success </b>, and <b style={{color:"#D63384"}}>danger</b> keys from  <b style={{color:"#D63384"}}>   $theme-colors  </b>for links, buttons, and<br/>form states. Replacing the values of these keys should present no issues, but removing them may cause<br/> Sass compilation issues. In these instances, you’ll need to modify the Sass code that makes use of those<br/> values.</p>
        <h1><br/>Functions</h1>
        <h1><br/>Colors</h1>
        <p>Next to the
        <a href="https://getbootstrap.com/docs/5.0/customize/color/#color-sass-maps"style={{color:"#0D6EFD",textDecorationLine:"underline",marginLeft:"10px",marginRight:"10px"}}><u>Sass maps </u></a>we have, theme colors can also be used as standalone variables, like <b style={{color:"#D63384"}}>   $primary </b>.</p>
        <Col md="8">
        <div style={{ borderRadius:"4px" }}><img src={logo3} style={{height:"30%", width:"102%"}} /></div></Col>
        <p> Bootstrap assumes the presence of some specific keys within Sass maps as we used and extend these<br/>ourselves. As you customize the included maps, you may encounter errors where a specific Sass map’s<br/>key is being used.<br/><br/>For example, we use the<b style={{color:"#D63384"}}> tint-color() </b>,<b style={{color:"#D63384"}}>  shade-color()  </b>, and <b style={{color:"#D63384"}}>lighten()</b> keys from  <b style={{color:"#D63384"}}> darken() </b>for links, buttons<br/>form states. Replacing the values of these keys should present no issues, but removing them may cause <br/>will change the lightness by a fixed amount, which often doesn’t lead to the desired effect.</p>
        <Col md="8">
        <div style={{ borderRadius:"4px" }}><img src={logo4} style={{height:"30%", width:"102%"}} /></div></Col>
        <p><br/>In practice, you’d call the function and pass in the color and weight parameters.</p>
        <Col md="8">
        <div style={{ borderRadius:"4px" }}><img src={logo5} style={{height:"30%", width:"102%"}} /></div></Col>
        <h1><br/>Mixins</h1>
        <p>  Our  <b style={{color:"#D63384"}}> scss/mixins/ </b> directory has a ton of mixins that power parts of Bootstrap and can also be used <br/>across your own project.</p>
        <h1><br/>Color schemes</h1>
        <p>A shorthand mixin for the<b style={{color:"#D63384"}}> prefers-color-scheme</b> media query is available with support for<b style={{color:"#D63384"}}> light</b>,<b style={{color:"#D63384"}}> dark </b>,<br/>and custom color schemes.</p>
        <Col md="8">
        <div style={{ borderRadius:"4px" }}><img src={logo6} style={{height:"30%", width:"102%"}} /></div></Col>
        <Col md="8">
        <br/><div style={{ borderRadius:"4px" }}><img src={logo7} style={{height:"30%", width:"102%"}} /></div></Col>
    </Row>
    

    
   
     
  </React.Fragment>
  )
  }

export default connect(null, { setBreadcrumbItems })(EmailRead);