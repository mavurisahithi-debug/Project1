/*import React, { useEffect } from 'react';
import {
    Col,
    Row,
    Card,
    CardBody
} from "reactstrap";
import { Link } from "react-router-dom";

import { connect } from "react-redux";

//Import Action to copy breadcrumb items from local state to redux state
import { setBreadcrumbItems } from "../../store/actions";

//Import Images
import imgdark from "../../assets/images/logo-dark.png";

const PagesInvoice = (props) => {
    document.title = "Invoice | Lexa - Responsive Bootstrap 5 Admin Dashboard";

    const breadcrumbItems = [
        { title: "Lexa", link: "#" },
        { title: "Pages", link: "#" },
        { title: "Invoice", link: "#" },
    ]

    useEffect(() => {
        props.setBreadcrumbItems('Invoice', breadcrumbItems)
    })

    //Print the Invoice
    const printInvoice = () => {
        window.print()
    }

    return (
        <React.Fragment>
            <Row>
                <Col xs="12">
                    <Card>
                        <CardBody>

                            <Row>
                                <Col xs="12">
                                    <div className="invoice-title">
                                        <h4 className="float-end font-size-16"><strong>Order # 12345</strong></h4>
                                        <h3>
                                            <img src={imgdark} alt="logo" height="24" />
                                        </h3>
                                    </div>
                                    <hr />
                                    <Row>
                                        <Col xs="6">
                                            <address>
                                                <strong>Billed To:</strong><br />
                                                            John Smith<br />
                                                            1234 Main<br />
                                                            Apt. 4B<br />
                                                            Springfield, ST 54321
                                                        </address>
                                        </Col>
                                        <Col xs="6" className="text-end">
                                            <address>
                                                <strong>Shipped To:</strong><br />
                                                            Kenny Rigdon<br />
                                                            1234 Main<br />
                                                            Apt. 4B<br />
                                                            Springfield, ST 54321
                                                        </address>
                                        </Col>
                                    </Row>
                                    <Row>
                                        <Col xs="6" className="mt-4">
                                            <address>
                                                <strong>Payment Method:</strong><br />
                                                            Visa ending **** 4242<br />
                                                            jsmith@email.com
                                                        </address>
                                        </Col>
                                        <Col xs="6" className="mt-4 text-end">
                                            <address>
                                                <strong>Order Date:</strong><br />
                                                            October 7, 2016<br /><br />
                                            </address>
                                        </Col>
                                    </Row>
                                </Col>
                            </Row>

                            <Row>
                                <Col xs="12">
                                    <div>
                                        <div className="p-2">
                                            <h3 className="font-size-16"><strong>Order summary</strong></h3>
                                        </div>
                                        <div className="">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <td><strong>Item</strong></td>
                                                            <td className="text-center"><strong>Price</strong></td>
                                                            <td className="text-center"><strong>Quantity</strong>
                                                            </td>
                                                            <td className="text-end"><strong>Totals</strong></td>
                                                        </tr>
                                                    </thead>
                                                    <tbody>

                                                        <tr>
                                                            <td>BS-200</td>
                                                            <td className="text-center">$10.99</td>
                                                            <td className="text-center">1</td>
                                                            <td className="text-end">$10.99</td>
                                                        </tr>
                                                        <tr>
                                                            <td>BS-400</td>
                                                            <td className="text-center">$20.00</td>
                                                            <td className="text-center">3</td>
                                                            <td className="text-end">$60.00</td>
                                                        </tr>
                                                        <tr>
                                                            <td>BS-1000</td>
                                                            <td className="text-center">$600.00</td>
                                                            <td className="text-center">1</td>
                                                            <td className="text-end">$600.00</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="thick-line"></td>
                                                            <td className="thick-line"></td>
                                                            <td className="thick-line text-center">
                                                                <strong>Subtotal</strong></td>
                                                            <td className="thick-line text-end">$670.99</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="no-line"></td>
                                                            <td className="no-line"></td>
                                                            <td className="no-line text-center">
                                                                <strong>Shipping</strong></td>
                                                            <td className="no-line text-end">$15</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="no-line"></td>
                                                            <td className="no-line"></td>
                                                            <td className="no-line text-center">
                                                                <strong>Total</strong></td>
                                                            <td className="no-line text-end">
                                                                <h4 className="m-0">$685.99</h4></td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>

                                            <div className="d-print-none">
                                                <div className="float-end">
                                                    <Link to="#" onClick={printInvoice} className="btn btn-success waves-effect waves-light me-2"><i className="fa fa-print"></i></Link>{" "}
                                                    <Link to="#" className="btn btn-primary waves-effect waves-light">Send</Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </Col>
                            </Row>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </React.Fragment>
    );
}

export default connect(null, { setBreadcrumbItems })(PagesInvoice);*/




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
        <h1><br/><br/>Icons</h1>
        <p  style={{fontSize:"15px"}}>Guidance and suggestions for using external icon libraries with Bootstrap.</p>
        </Col>
        <Col md="2" style={{ marginLeft: "58%", position: "fixed" }}></Col>
        <Col md="1"></Col>
       <Col md="3" style={{marginLeft:"40px"}}>
          <div><img src={simg} style={{ height: "30%", width: "33%" }} /></div></Col>
          <Col md="3"><div style={{ width: "300px", position: "absolute", right: "200px" }}><u style={{ textDecoration: "none",fontSize:"12px" }}>Design and Developemnt<br />tips in your inbox.Every<br />Weakday<br/>ads via Carbon</u></div>
        </Col>
<Col md="8" style={{marginLeft:"40px"}}>
<p style={{fontSize:"15px"}}><br/><br/>While Bootstrap doesn’t include an icon set by default, we do have our own comprehensive icon library called Bootstrap Icons. Feel free to use them or any other icon set in your project. We’ve included details for Bootstrap Icons and other preferred icon sets below.</p>
<p style={{fontSize:"15px"}}>While most icon sets include multiple file formats, we prefer SVG implementations for their improved accessibility and vector support.</p>
<h3><br/>Bootstrap Icons</h3>
<p style={{fontSize:"15px"}}>Bootstrap Icons is a growing library of SVG icons that are designed by @mdo and maintained by the Bootstrap Team. The beginnings of this icon set come from Bootstrap’s very own components—our forms, carousels, and more. Bootstrap has very few icon needs out of the box, so we didn’t need much. However, once we got going, we couldn’t stop making more.</p>
<p style={{fontSize:"15px"}}>Oh, and did we mention they’re completely open source? Licensed under MIT, just like Bootstrap, our icon set is available to everyone.</p>
<p style={{fontSize:"15px"}}>Learn More about Bootstrap Icons including how to install them and recommended usage.</p>
<h3><br/>Alternatives</h3>
<p style={{fontSize:"15px"}}>We’ve tested and used these icon sets ourselves as preferred alternatives to Bootstrap Icons.</p>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Font Awesome</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Feather</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Octicons</u></span></a>
<h3><br/>More options</h3>
<p style={{fontSize:"15px"}}>While we haven’t tried these out ourselves, they do look promising and provide multiple formats, including SVG.</p>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Bytesize</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Google Material Icons</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Ionicons</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Dripicons</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Ikons</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Icons8</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>Icofont</u></span></a><br/>
<a style={{fontSize:"15px"}}><b style={{fontSize:"33px"}}>.</b><span style={{color:"blue"}}><u>CoreUi Icons</u></span></a><br/>

</Col>
             </Row>
        </React.Fragment>
    )
}
export default connect(null)(ChartsKnob);
