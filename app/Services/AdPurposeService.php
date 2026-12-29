<?php

namespace App\Services;

use App\Models\AdPurpose;

class AdPurposeService
{
  public function getAdPurpose(){
    return AdPurpose::all();
  }
}
