<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Invoice;
use App\Models\InvoiceProduct;
use App\Models\UsserAddress;
use App\Models\OfflineUser;
use Illuminate\Support\Facades\DB;
use Illuminate\View\View;
use Exception;


class InvoiceController extends Controller
{
    function InvoicePage():View{
        return view('pages.dashboard.invoice-page');
    }

    function SalePage():View{
        return view('pages.dashboard.sale-page');
    }

    // function invoiceCreate(Request $request){

    //     DB::beginTransaction();

    //     try {

    //     $user_id=Auth()->id();
    //     $total=$request->input('total');
    //     $discount=$request->input('discount');
    //     $vat=$request->input('vat');
    //     $payable=$request->input('payable');

    //     $customer_id=$request->input('customer_id');

    //     $invoice= Invoice::create([
    //         'total'=>$total,
    //         'discount'=>$discount,
    //         'vat'=>$vat,
    //         'payable'=>$payable,
    //         'user_id'=>$user_id,
    //         'customer_id'=>$customer_id,
    //     ]);


    //    $invoiceID=$invoice->id;

    //    $products= $request->input('products');

    //    foreach ($products as $EachProduct) {
    //         InvoiceProduct::create([
    //             'invoice_id' => $invoiceID,
    //             'user_id'=>$user_id,
    //             'product_id' => $EachProduct['product_id'],
    //             'qty' =>  $EachProduct['qty'],
    //             'sale_price'=>  $EachProduct['sale_price'],
    //         ]);
    //     }

    //    DB::commit();

    //    return 1;

    //     }
    //     catch (Exception $e) {
    //         DB::rollBack();
    //         return 0;
    //     }

    // }

    function invoiceCreate(Request $request)
    {
        DB::beginTransaction();

        try {

            $authUser = auth()->id(); // Logged-in user (online order)
            $offlineCustomerId = $request->input('customer_id'); // offline user table id

            /**
             * FINAL RULE:
             * --------------------------------
             * Online Order  -> user_id = auth()->id(), offline_user_id = null
             * Offline Invoice -> user_id = null, offline_user_id = selected offline user ID
             */

            $user_id = $authUser ? $authUser : null;
            $offline_user_id = !$authUser ? $offlineCustomerId : null;

            $invoice = Invoice::create([
                'total'          => $request->input('subtotal'),
                'discount'       => $request->input('discount'),
                'vat'            => $request->input('total_gst'),
                'payable'        => $request->input('payable'),
                'payment_mode'   => $request->input('payment_mode') ?? 'cash',

                'user_id'        => $user_id,            // online
                'offline_user_id'=> $request->input('customer_id'),    // offline
                'customer_id'    => null,                // not used anymore
            ]);
    //         'total'=>$total,
    //         'discount'=>$discount,
    //         'vat'=>$vat,
    //         'payable'=>$payable,
    //         'user_id'=>$user_id,
    //         'customer_id'=>$customer_id,
            $invoiceID = $invoice->id;

            // foreach ($request->input('products') as $item) {


                foreach ($request->input('products') as $item) {

                    InvoiceProduct::create([
                        'invoice_id'  => $invoiceID,
                        'user_id'     => $user_id,
                        'product_id'  => $item['product_id'],
                        'qty'         => $item['qty'],
                        'sale_price'  => $item['price_incl'],  // FIXED
                    ]);
                }



            DB::commit();
            return 1;

        } catch (Exception $e) {
            DB::rollBack();
             return response()->json(['error' => $e->getMessage()], 500);
        }
    }


    function invoiceSelect(Request $request){
        $user_id=Auth()->id();
       return Invoice::where('user_id',$user_id)->with('offline_users')->get();
        // return Invoice::where('user_id', $user_id)
        // ->with(['offline_users', 'offline_users'])
        // ->get();
        //not id need
        // return Invoice::with('usser_addresses')->get();
        //   return Invoice::with(['usser_addresses:id,user_id,owner_name,phone'])
        // ->get(['id', 'user_id', 'total', 'vat', 'discount', 'payable']);
        // $user_id = auth()->id();

        // return Invoice::where('user_id', $user_id)
        //     ->with(['usser_addresses:id,owner_name,phone'])
        //     ->get();
    }


    // function InvoiceDetails(Request $request){
    //     $user_id=Auth()->id();
    //     $customerDetails=UsserAddress::where('user_id',$user_id)->where('id',$request->input('cus_id'))->first();
    //     $invoiceTotal=Invoice::where('user_id','=',$user_id)->where('id',$request->input('inv_id'))->first();
    //     $invoiceProduct=InvoiceProduct::where('invoice_id',$request->input('inv_id'))
    //         ->where('user_id',$user_id)->with('product')
    //         ->get();
    //     return array(
    //         'customer'=>$customerDetails,
    //         'invoice'=>$invoiceTotal,
    //         'product'=>$invoiceProduct,
    //     );
    // }
    function InvoiceDetails(Request $request) {

        $invoice = Invoice::with(['offline_users', 'usser_addresses'])
                        ->where('id', $request->inv_id)
                        ->first();

        if (!$invoice) {
            return response()->json(['error' => 'Invoice not found'], 404);
        }

        // CASE A: Offline customer
        if ($invoice->offline_user_id) {
            $customerDetails = $invoice->offline_users;
        }
        // CASE B: Online customer
        else {
            $customerDetails = $invoice->usser_addresses;
        }

        // invoice products
        $products = InvoiceProduct::where('invoice_id', $request->inv_id)
                        ->with('product')
                        ->with('product.hsn')
                        ->get();

        return [
            "customer" => $customerDetails,
            "invoice"  => $invoice,
            "product"  => $products,
            "hsn"      => $invoice->hsn,
        ];
    }


    // function invoiceDelete(Request $request){
    //     DB::beginTransaction();
    //     try {
    //         $user_id=$request->header('id');
    //         InvoiceProduct::where('invoice_id',$request->input('inv_id'))
    //             ->where('user_id',$user_id)
    //             ->delete();
    //         Invoice::where('id',$request->input('inv_id'))->delete();
    //         DB::commit();
    //         return 1;
    //     }
    //     catch (Exception $e){
    //         // DB::rollBack();
    //         // return 0;
    //         return response()->json(['error' => $e->getMessage()], 500);
    //     }
    // }
    function invoiceDelete(Request $request)
{
    DB::beginTransaction();

    try {
        $invoiceId = $request->input('inv_id');

        // Delete child rows first
        InvoiceProduct::where('invoice_id', $invoiceId)->delete();

        // Now delete invoice
        Invoice::where('id', $invoiceId)->delete();

        DB::commit();
        return 1;

    } catch (Exception $e) {
        DB::rollBack();
        return 0;
    }
}

}
