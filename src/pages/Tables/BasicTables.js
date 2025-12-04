/*import React, { useEffect } from "react"


import {
  Table,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
} from "reactstrap"

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

const BasicTable = (props) => {
  document.title = "Basic Tables | Lexa - Responsive Bootstrap 5 Admin Dashboard";

  
  const breadcrumbItems = [
    { title : "Lexa", link : "#" },
    { title : "Tables", link : "#" },
    { title : "Basic Tables", link : "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems('Basic Tables', breadcrumbItems)
  })
  return (
    <React.Fragment>
      <Row>
        <Col md={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Basic example</CardTitle>
              <p className="card-title-desc">
                For basic styling—light padding and only horizontal
                    dividers—add the base className <code>.table</code> to any
                     <code>&lt;table&gt;</code>.
                 </p>

              <div className="table-responsive">
                <Table className="table mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Dark table</CardTitle>
              <p className="card-title-desc">
                You can also invert the colors—with light text on dark
                    backgrounds—with <code>.table-dark</code>.
                 </p>

              <div className="table-responsive">
                <Table className="table table-dark mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col xl={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Table head</CardTitle>
              <p className="card-title-desc">
                Use one of two modifier className to make{" "}
                <code>&lt;thead&gt;</code>s appear light or dark gray.
                 </p>

              <div className="table-responsive">
                <Table className="table mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Striped rows</CardTitle>
              <p className="card-title-desc">
                Use <code>.table-striped</code> to add zebra-striping to any
                    table row within the <code>&lt;tbody&gt;</code>.
                 </p>

              <div className="table-responsive">
                <Table className="table table-striped mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col lg={6}>
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">Colored table</h4>
              <p className="card-title-desc">You can also invert the colors—with light text on dark
                                            backgrounds—with <code>.table-primary</code>.</p>


              <div className="table-responsive">
                <Table className="table-primary table-striped mb-0">

                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>

            </div>
          </div>
        </Col>

        <Col lg={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Colored Bordered table</CardTitle>
              <p className="card-title-desc">Add <code>.table-bordered</code> for borders on all sides of
                                            the table and cells.</p>

              <div className="table-responsive">
                <Table className="table-bordered border-primary mb-0">

                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>

            </CardBody>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col lg={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Bordered table</CardTitle>
              <p className="card-title-desc">
                Add <code>.table-bordered</code> for borders on all sides of
                    the table and cells.
                 </p>

              <div className="table-responsive">
                <Table className="table table-bordered mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col xl={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Borderless table</CardTitle>
              <p className="card-title-desc">
                {" "}
                    Add <code>.table-borderless</code> for a table without
                    borders.
                 </p>

              <div className="table-responsive">
                <Table className="table table-borderless mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col xl={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Hoverable </CardTitle>
              <p className="card-title-desc">
                Add <code>.table-hover</code> to enable a hover state on
                    table rows within a <code>&lt;tbody&gt;</code>.
                 </p>

              <div className="table-responsive">
                <Table className="table table-hover mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col lg={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Small table </CardTitle>
              <p className="card-title-desc">
                {" "}
                    Add <code>.table-sm</code> to make tables more compact by
                    cutting cell padding in half.
                 </p>

              <div className="table-responsive">
                <Table className="table table-sm m-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                    <tr>
                      <th scope="row">4</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">5</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
      <Row>
        <Col lg={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Contextual className </CardTitle>
              <p className="card-title-desc">
                Use contextual className to color table rows or individual
                cells.
                 </p>

              <div className="table-responsive">
                <Table className="table mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Column heading</th>
                      <th>Column heading</th>
                      <th>Column heading</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="table-light">
                      <th scope="row">1</th>
                      <td>Column content</td>
                      <td>Column content</td>
                      <td>Column content</td>
                    </tr>

                    <tr className="table-success">
                      <th scope="row">2</th>
                      <td>Column content</td>
                      <td>Column content</td>
                      <td>Column content</td>
                    </tr>

                    <tr className="table-info">
                      <th scope="row">3</th>
                      <td>Column content</td>
                      <td>Column content</td>
                      <td>Column content</td>
                    </tr>

                    <tr className="table-warning">
                      <th scope="row">4</th>
                      <td>Column content</td>
                      <td>Column content</td>
                      <td>Column content</td>
                    </tr>

                    <tr className="table-danger">
                      <th scope="row">5</th>
                      <td>Column content</td>
                      <td>Column content</td>
                      <td>Column content</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>

        <Col lg={6}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Captions </CardTitle>
              <p className="card-title-desc">
                A <code>&lt;caption&gt;</code> functions like a heading for
                    a table. It helps users with screen readers to find a table
                    and understand what it’s about and decide if they want to
                    read it.
                 </p>

              <div className="table-responsive">
                <Table className="table mb-0">
                  <caption>List of users</caption>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>First Name</th>
                      <th>Last Name</th>
                      <th>Username</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Mark</td>
                      <td>Otto</td>
                      <td>@mdo</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Jacob</td>
                      <td>Thornton</td>
                      <td>@fat</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Larry</td>
                      <td>the Bird</td>
                      <td>@twitter</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={12}>
          <Card>
            <CardBody>
              <CardTitle className="h4">Responsive table </CardTitle>
              <p className="card-title-desc">
                Create responsive tables by wrapping any <code>.table</code>{" "}
                    in <code>.table-responsive</code>
                    to make them scroll horizontally on small devices (under
                    768px).
                 </p>

              <div className="table-responsive">
                <Table className="table mb-0">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Table heading</th>
                      <th>Table heading</th>
                      <th>Table heading</th>
                      <th>Table heading</th>
                      <th>Table heading</th>
                      <th>Table heading</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                      <td>Table cell</td>
                    </tr>
                  </tbody>
                </Table>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>

    </React.Fragment>
  )
}

export default connect(null, { setBreadcrumbItems })(BasicTable);*/


import React, { useEffect } from "react"
import {
  Table,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
} from "reactstrap"

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";
import simg from "../Dashboard/simg.png";
import re1 from "../Dashboard/r1.png";
import re11 from "../Dashboard/r2.png";
import re111 from "../Dashboard/r3.png";
import re1111 from "../Dashboard/r4.png";
import re11111 from "../Dashboard/r5.png";
import re111111 from "../Dashboard/r6.png";
import re1111111 from "../Dashboard/r7.png";


const BasicTable = (props) => {
  document.title = "Basic Tables | Lexa - Responsive Bootstrap 5 Admin Dashboard";

  
  const breadcrumbItems = [
    { title : "Lexa", link : "#" },
    { title : "Tables", link : "#" },
    { title : "Basic Tables", link : "#" },
  ]

  useEffect(() => {
    props.setBreadcrumbItems(' reboot', breadcrumbItems)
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
      <h1 style={{fontSize:"50px"}}><br/>Reboot<button className="btn btn-light" style={{border:"solid 1px black",marginLeft:"550px"}}>view in GitHub</button><br /></h1>
      <p style={{fontSize:"23px",color:"black"}}>Reboot, a collection of element-specific CSS changes in a single file,<br /> kickstart Bootstrap to provide an elegant, consistent, and simple baseline<br/>to build upon.</p>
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
      <div style={{ backgroundColor: "#F8F9FA",borderRadius:"4px" }}><img src={simg} style={{height:"30%", width:"33%"}} /></div></Col>
      <Col md="3"><div style={{ width:"300px",position:"absolute", right:"260px"}}><u style={{textDecoration:"none"}}><br/>Build your website for just $3.88/mth.<br />More value and performance with<br/> Namecheap.<br/>ads via Carbon.</u></div>
    </Col>
    <h1><br/><br/>Approach</h1><p style={{fontSize:"17px"}}>Whenever possible, avoid modifying Bootstrap’s core files. For Sass, that means creating your own<br/>stylesheet that imports Bootstrap so you can modify and extend it. Assuming you’re using a package<br/>manager like npm, you’ll have a file structure that looks like this:<br/><br/>Here are our guidelines and reasons for choosing what to override in Reboot:<br/><br/><b>1.</b> Update some browser default values to use rems instead of ems for scalable component spacing.<br/><b>2.</b> Avoid margin-top. Vertical margins can collapse, yielding unexpected results. More importantly<br/>&nbsp;&nbsp;&nbsp;&nbsp;though, a single direction of margin is a simpler mental model.<br/><b>3.</b> For easier scaling across device sizes, block elements should use rems for margins.<br/><b>4.</b> Keep declarations of font-related properties to a minimum, using inherit whenever possible.</p>
    <h1><br/><br/>Page defaults</h1><p style={{fontSize:"17px"}}>The <b style={{color:"pink"}}>&lt;html&gt;</b> and <b style={{color:"pink"}}>&lt;body&gt;</b> elements are updated to provide better page-wide defaults. More specifically:<br/><br/><b>1. </b>The box-sizing is globally set on every element—including *::before and *::after, to border-box.<br/>&nbsp;&nbsp;&nbsp;&nbsp;This ensures that the declared width of element is never exceeded due to padding or border.<br/>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;No base font-size is declared on the <b style={{color:"pink"}}>&lt;html&gt;</b>, but 16px is assumed (the browser default). font-<br/><b>2. </b> The <b style={{color:"pink"}}>&lt;body&gt;</b>also sets a global font-family, font-weight, line-height, and color. This is inherited<br/>&nbsp;&nbsp;&nbsp;&nbsp;later by some form elements to prevent font inconsistencies.<br/><b>3. </b>For safety, the <b style={{color:"pink"}}>&lt;body&gt;</b>has a declared background-color, defaulting to #fff.</p>
    <h1><br/><br/>Native font stack</h1><p style={{fontSize:"17px"}}>Bootstrap utilizes a “native font stack” or “system font stack” for optimum text rendering on every<br/>device and OS. These system fonts have been designed specifically with today’s devices in mind, with<br/>improved rendering on screens, variable font support, and more. Read more about native font stacks in<br/>this Smashing Magazine article.</p>
    <Col md="8">
    <br/><div style={{ borderRadius:"4px" }}><img src={re1} style={{height:"30%", width:"102%"}} /></div></Col>
    <h1><br></br>Headings and paragraphs</h1><p style={{fontSize:"17px"}}>All heading elements—e.g., &lt;h1&gt;—and &lt;p&gt; are reset to have their margin-top removed. Headings<br/>margin-bottom: .5rem added and paragraphs margin-bottom: 1rem for easy spacing.</p>
    <Col md="8">
    <br/><div style={{ borderRadius:"4px" }}><img src={re11} style={{height:"30%", width:"102%"}} /></div></Col>
    <h1><br></br>Lists</h1><p style={{fontSize:"17px"}}>All lists—&lt;ul&gt;, &lt;ol&gt;, and &lt;dl&gt;—have their margin-top removed and a margin-bottom: 1rem. Nested lists<br/>have no margin-bottom. We’ve also reset the padding-left on &lt;ul&gt; and &lt;ol&gt; elements.</p>
    <Col md="8">
    <br/><div style={{ borderRadius:"4px" }}><img src={re111} style={{height:"30%", width:"102%"}} /></div></Col>
    <h1><br></br>Blockquote</h1><p style={{fontSize:"17px"}}>The default margin on blockquotes is 1em 40px, so we reset that to 0 0 1rem for something more<br/>consistent with other elements.
    <Col md="8">
    <br/><div style={{ borderRadius:"4px" }}><img src={re1111} style={{height:"30%", width:"102%"}} /></div></Col></p>
    <h1><br></br>Inline elements</h1><p style={{fontSize:"17px"}}>The &lt;abbr&gt; element receives basic styling to make it stand out amongst paragraph text.</p>
    <Col md="8">
    <div style={{ borderRadius:"4px" }}><img src={re11111} style={{height:"30%", width:"102%"}} /></div></Col>
    <h1>HTML5 [hidden] attribute</h1><p style={{fontSize:"17px"}}>HTML5 adds a new global attribute named [hidden], which is styled as display: none by default.<br/>Borrowing an idea from PureCSS, we improve upon this default by making [hidden] <br/> to help prevent its display from getting accidentally overridden.</p>
    <Col md="8">
    <div style={{ borderRadius:"4px" }}><img src={re111111} style={{height:"30%", width:"102%"}} /></div></Col>
    <Col md="8">
    <div style={{ borderRadius:"4px" }}><br/><img src={re1111111} style={{height:"30%", width:"102%"}} /></div></Col>
    <p style={{fontSize:"17px"}}><br/>To merely toggle the visibility of an element, meaning its display is not modified and the element can <br/>still affect the flow of the document, use the .invisible class instead.<br/><br/></p>
    </Row>
    
    

    
   
     
  </React.Fragment>
  )
  }

export default connect(null, { setBreadcrumbItems })(BasicTable);